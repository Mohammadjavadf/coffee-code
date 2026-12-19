import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import Link from "@tiptap/extension-link";
import Underline from "@tiptap/extension-underline";
import { TextStyle, FontSize } from "@tiptap/extension-text-style";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  List,
  ListOrdered,
  AlignRight,
  AlignCenter,
  AlignLeft,
  AlignJustify,
  Link as LinkIcon,
  ImagePlus,
  Undo,
  Redo,
  Quote,
  Minus,
  LoaderCircle,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

/*
 * Image node:
 * - width و align به‌عنوان attribute واقعی ذخیره می‌شوند.
 * - style در HTML نهایی ساخته می‌شود؛ بنابراین با updateAttributes از بین نمی‌رود.
 * - allowBase64 برای سازگاری با محتوای قدیمی حفظ شده است؛ تصاویر جدید روی سرور آپلود می‌شوند.
 */
const ResizableImage = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      width: {
        default: "100%",
        parseHTML: (element) =>
          element.getAttribute("width") ||
          element.style.width ||
          "100%",
      },
      align: {
        default: "center",
        parseHTML: (element) => {
          const margin = element.style.margin;
          if (margin?.includes("auto") && !margin.includes("0 1em")) return "center";
          if (margin?.includes("0 1em")) return "right";
          if (margin?.includes("1em 0 1em 0")) return "left";
          return element.getAttribute("data-align") || "center";
        },
      },
    };
  },

  renderHTML({ HTMLAttributes }) {
    const width = HTMLAttributes.width || "100%";
    const align = HTMLAttributes.align || "center";
    const margin =
      align === "right"
        ? "1em 0 1em auto"
        : align === "left"
          ? "1em auto 1em 0"
          : "1em auto";

    const {
      width: _width,
      align: _align,
      style: existingStyle,
      ...rest
    } = HTMLAttributes;

    return [
      "img",
      {
        ...rest,
        "data-align": align,
        style: [
          existingStyle,
          `width: ${width}`,
          "max-width: 100%",
          "height: auto",
          "display: block",
          `margin: ${margin}`,
          "border-radius: 8px",
        ]
          .filter(Boolean)
          .join("; "),
      },
    ];
  },
});

const FONT_SIZES = ["12px", "14px", "16px", "18px", "20px", "24px", "28px", "32px"];

const DEFAULT_BLOCK_SIZES = {
  paragraph: "16px",
  1: "32px",
  2: "24px",
  3: "20px",
  4: "18px",
};

function normalizeFontSize(value) {
  if (!value) return "";
  const match = String(value).match(/(\d+(?:\.\d+)?)\s*(px|pt|rem|em)?/i);
  if (!match) return "";
  const number = Number(match[1]);
  const unit = (match[2] || "px").toLowerCase();
  if (unit === "rem" || unit === "em") return `${Math.round(number * 16)}px`;
  if (unit === "pt") return `${Math.round(number * 1.333)}px`;
  return `${number}px`;
}

export default function CustomEditor({ value, onChange }) {
  const [imageAlt, setImageAlt] = useState("");
  const [imageWidth, setImageWidth] = useState("100%");
  const [imageAlign, setImageAlign] = useState("center");
  const [showImageSettings, setShowImageSettings] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [currentFontSize, setCurrentFontSize] = useState("16px");
  const [currentBlock, setCurrentBlock] = useState("P");

  const fileInputRef = useRef(null);
  const savedSelectionRef = useRef(null);
  const editorRef = useRef(null);

  const updateToolbarState = useCallback((activeEditor) => {
    if (!activeEditor) return;

    const textStyleSize = activeEditor.getAttributes("textStyle")?.fontSize;
    const heading = [1, 2, 3, 4].find((level) =>
      activeEditor.isActive("heading", { level }),
    );

    let size = normalizeFontSize(textStyleSize);
    if (!size) {
      size = heading
        ? DEFAULT_BLOCK_SIZES[heading]
        : DEFAULT_BLOCK_SIZES.paragraph;
    }

    setCurrentFontSize(size);
    setCurrentBlock(heading ? `H${heading}` : activeEditor.isActive("paragraph") ? "P" : "متن");
  }, []);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3, 4] },
      }),
      Underline,
      TextStyle,
      FontSize,
      TextAlign.configure({
        types: ["heading", "paragraph"],
        alignments: ["left", "center", "right", "justify"],
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: { class: "text-brand-600 underline" },
      }),
      ResizableImage.configure({
        inline: false,
        allowBase64: true,
      }),
    ],
    content: value || "",
    onUpdate: ({ editor: updatedEditor }) => {
      onChange?.(updatedEditor.getHTML());
      updateToolbarState(updatedEditor);
    },
    onSelectionUpdate: ({ editor: updatedEditor }) => {
      updateToolbarState(updatedEditor);
    },
    editorProps: {
      attributes: {
        class:
          "prose prose-lg max-w-none focus:outline-none min-h-[600px] p-6 editor-content",
        dir: "rtl",
      },
    },
  });

  useEffect(() => {
    editorRef.current = editor;
    if (!editor) return undefined;

    updateToolbarState(editor);
    const handleSelectionChange = () => updateToolbarState(editor);

    editor.on("selectionUpdate", handleSelectionChange);
    editor.on("transaction", handleSelectionChange);

    return () => {
      editor.off("selectionUpdate", handleSelectionChange);
      editor.off("transaction", handleSelectionChange);
    };
  }, [editor, updateToolbarState]);

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || "", false);
      updateToolbarState(editor);
    }
  }, [value, editor, updateToolbarState]);

  const rememberSelection = useCallback(() => {
    if (!editor) return;
    const { from, to } = editor.state.selection;
    savedSelectionRef.current = { from, to };
  }, [editor]);

  const restoreSelection = useCallback(() => {
    if (!editor) return;
    const saved = savedSelectionRef.current;
    if (!saved) {
      editor.commands.focus();
      return;
    }

    const maxPosition = editor.state.doc.content.size;
    const from = Math.min(saved.from, maxPosition);
    const to = Math.min(saved.to, maxPosition);

    editor
      .chain()
      .focus()
      .setTextSelection({ from: Math.min(from, to), to: Math.max(from, to) })
      .run();
  }, [editor]);

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file || !editor) return;

    if (!file.type.startsWith("image/")) {
      window.alert("لطفاً یک فایل تصویری معتبر انتخاب کنید.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      window.alert("حجم تصویر نباید بیشتر از ۵ مگابایت باشد.");
      return;
    }

    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch("/api/upload_image.php", {
        method: "POST",
        body: formData,
        credentials: "same-origin",
      });

      const responseText = await response.text();
      let result;

      try {
        result = JSON.parse(responseText);
      } catch {
        throw new Error(`پاسخ نامعتبر سرور: ${responseText.slice(0, 180)}`);
      }

      if (!response.ok || !result.success || !(result.url || result.path)) {
        throw new Error(result.error || "آپلود تصویر ناموفق بود.");
      }

      const imageUrl = result.url || `/${String(result.path).replace(/^\/+/, "")}`;

      restoreSelection();
      editor
        .chain()
        .focus()
        .setImage({
          src: imageUrl,
          alt: "",
          title: "",
          width: "100%",
          align: "center",
        })
        .run();

      setImageAlt("");
      setImageWidth("100%");
      setImageAlign("center");
      setShowImageSettings(true);
      updateToolbarState(editor);
    } catch (error) {
      console.error("Image upload error:", error);
      window.alert(error.message || "خطا در آپلود تصویر.");
    } finally {
      setIsUploading(false);
    }
  };

  const openImageSettings = () => {
    if (!editor) return;

    if (!editor.isActive("image")) {
      window.alert("ابتدا روی تصویر موردنظر کلیک کنید.");
      return;
    }

    const attrs = editor.getAttributes("image");
    setImageAlt(attrs.alt || "");
    setImageWidth(attrs.width || "100%");
    setImageAlign(attrs.align || "center");
    setShowImageSettings(true);
  };

  const applyImageSettings = () => {
    if (!editor || !editor.isActive("image")) {
      setShowImageSettings(false);
      return;
    }

    editor
      .chain()
      .focus()
      .updateAttributes("image", {
        alt: imageAlt.trim(),
        width: imageWidth,
        align: imageAlign,
      })
      .run();

    setShowImageSettings(false);
  };

  const applyFontSize = (size) => {
    if (!editor || !size) return;
    restoreSelection();
    editor.chain().focus().setFontSize(size).run();
    setCurrentFontSize(size);
  };

  const setBlock = (type) => {
    if (!editor) return;
    const chain = editor.chain().focus();
    if (type === "P") chain.setParagraph().run();
    else chain.setHeading({ level: Number(type.slice(1)) }).run();
    updateToolbarState(editor);
  };

  if (!editor) {
    return (
      <div className="border border-gray-300 rounded-xl p-6 bg-white min-h-[400px]">
        در حال بارگذاری ویرایشگر...
      </div>
    );
  }

  return (
    <div className="custom-editor relative" dir="rtl">
      <div className="editor-toolbar bg-gray-50 border border-gray-300 border-b-0 p-2 flex flex-wrap items-center gap-1 shadow-sm rounded-t-xl">
        <div className="flex bg-white rounded-lg border border-gray-200 overflow-hidden">
          {["P", "H1", "H2", "H3", "H4"].map((block) => (
            <button
              key={block}
              type="button"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => setBlock(block)}
              className={`px-3 py-1.5 text-sm ${
                currentBlock === block
                  ? "bg-brand-50 text-brand-600"
                  : "text-gray-600 hover:bg-gray-50"
              } ${block !== "P" ? "font-bold" : ""}`}
              title={block === "P" ? "پاراگراف" : `عنوان ${block}`}
            >
              {block}
            </button>
          ))}
        </div>

        <div className="w-px h-6 bg-gray-300 mx-1" />

        <div className="flex items-center gap-1">
          <select
            aria-label="اندازه فونت متن انتخاب‌شده"
            value={currentFontSize}
            onMouseDown={rememberSelection}
            onChange={(event) => applyFontSize(event.target.value)}
            className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg px-2 py-1.5 outline-none cursor-pointer hover:bg-gray-50"
          >
            {!FONT_SIZES.includes(currentFontSize) && currentFontSize && (
              <option value={currentFontSize}>{currentFontSize} (فعلی)</option>
            )}
            {FONT_SIZES.map((size) => (
              <option key={size} value={size}>
                {size.replace("px", "")} پیکسل
              </option>
            ))}
          </select>
          <span className="text-[11px] text-gray-500 whitespace-nowrap">
            اندازه فعلی: {currentFontSize || "نامشخص"}
          </span>
        </div>

        <div className="w-px h-6 bg-gray-300 mx-1" />

        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => editor.chain().focus().toggleBold().run()} className={`p-2 rounded ${editor.isActive("bold") ? "bg-brand-50 text-brand-600" : "text-gray-600 hover:bg-gray-200"}`} title="ضخیم">
          <Bold size={18} />
        </button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => editor.chain().focus().toggleItalic().run()} className={`p-2 rounded ${editor.isActive("italic") ? "bg-brand-50 text-brand-600" : "text-gray-600 hover:bg-gray-200"}`} title="مورب">
          <Italic size={18} />
        </button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => editor.chain().focus().toggleUnderline().run()} className={`p-2 rounded ${editor.isActive("underline") ? "bg-brand-50 text-brand-600" : "text-gray-600 hover:bg-gray-200"}`} title="زیرخط">
          <UnderlineIcon size={18} />
        </button>

        <div className="w-px h-6 bg-gray-300 mx-1" />

        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => editor.chain().focus().toggleBulletList().run()} className={`p-2 rounded ${editor.isActive("bulletList") ? "bg-brand-50 text-brand-600" : "text-gray-600 hover:bg-gray-200"}`} title="لیست نشانه‌دار">
          <List size={18} />
        </button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => editor.chain().focus().toggleOrderedList().run()} className={`p-2 rounded ${editor.isActive("orderedList") ? "bg-brand-50 text-brand-600" : "text-gray-600 hover:bg-gray-200"}`} title="لیست شماره‌دار">
          <ListOrdered size={18} />
        </button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => editor.chain().focus().toggleBlockquote().run()} className={`p-2 rounded ${editor.isActive("blockquote") ? "bg-brand-50 text-brand-600" : "text-gray-600 hover:bg-gray-200"}`} title="نقل قول">
          <Quote size={18} />
        </button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => editor.chain().focus().setHorizontalRule().run()} className="p-2 rounded text-gray-600 hover:bg-gray-200" title="خط جداکننده">
          <Minus size={18} />
        </button>

        <div className="w-px h-6 bg-gray-300 mx-1" />

        {[
          ["right", AlignRight, "راست‌چین"],
          ["center", AlignCenter, "وسط‌چین"],
          ["left", AlignLeft, "چپ‌چین"],
          ["justify", AlignJustify, "تراز دوطرفه"],
        ].map(([alignment, Icon, title]) => (
          <button
            key={alignment}
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => editor.chain().focus().setTextAlign(alignment).run()}
            className={`p-2 rounded ${
              editor.isActive({ textAlign: alignment })
                ? "bg-brand-50 text-brand-600"
                : "text-gray-600 hover:bg-gray-200"
            }`}
            title={title}
          >
            <Icon size={18} />
          </button>
        ))}

        <div className="w-px h-6 bg-gray-300 mx-1" />

        <button
          type="button"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            const previousUrl = editor.getAttributes("link").href || "";
            const url = window.prompt("آدرس لینک را وارد کنید:", previousUrl);
            if (url === null) return;
            if (!url.trim()) {
              editor.chain().focus().extendMarkRange("link").unsetLink().run();
            } else {
              editor.chain().focus().extendMarkRange("link").setLink({ href: url.trim() }).run();
            }
          }}
          className={`p-2 rounded ${editor.isActive("link") ? "bg-brand-50 text-brand-600" : "text-gray-600 hover:bg-gray-200"}`}
          title="افزودن یا ویرایش لینک"
        >
          <LinkIcon size={18} />
        </button>

        <label
          className={`p-2 rounded text-gray-600 hover:bg-gray-200 cursor-pointer flex items-center ${isUploading ? "opacity-50 pointer-events-none" : ""}`}
          title="آپلود و درج تصویر"
        >
          {isUploading ? <LoaderCircle size={18} className="animate-spin" /> : <ImagePlus size={18} />}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="hidden"
            onClick={rememberSelection}
            onChange={handleImageUpload}
            disabled={isUploading}
          />
        </label>

        <button
          type="button"
          onMouseDown={(event) => event.preventDefault()}
          onClick={openImageSettings}
          className="p-2 rounded text-gray-600 hover:bg-gray-200 text-xs font-bold"
          title="تنظیمات تصویر انتخاب‌شده"
        >
          تنظیمات عکس
        </button>

        <div className="w-px h-6 bg-gray-300 mx-1" />

        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()} className="p-2 rounded text-gray-600 hover:bg-gray-200 disabled:opacity-30" title="بازگشت">
          <Undo size={18} />
        </button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()} className="p-2 rounded text-gray-600 hover:bg-gray-200 disabled:opacity-30" title="انجام مجدد">
          <Redo size={18} />
        </button>
      </div>

      <div className="border border-gray-300 border-t-0 rounded-b-xl bg-white shadow-sm relative">
        <EditorContent editor={editor} />

        {showImageSettings && (
          <div className="image-settings-panel absolute top-4 left-4 bg-white border border-gray-200 shadow-xl rounded-xl p-4 flex flex-col gap-3 z-[60] w-72" dir="rtl">
            <div className="flex items-center justify-between border-b border-gray-100 pb-2">
              <span className="text-sm font-bold text-gray-800">تنظیمات تصویر</span>
              <button type="button" onClick={() => setShowImageSettings(false)} className="text-gray-400 hover:text-red-500 text-xs">
                بستن
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">متن جایگزین (ALT)</label>
              <input
                type="text"
                value={imageAlt}
                onChange={(event) => setImageAlt(event.target.value)}
                className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-brand-400"
                placeholder="توضیح دقیق تصویر برای کاربران و سئو..."
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">عرض تصویر</label>
              <select value={imageWidth} onChange={(event) => setImageWidth(event.target.value)} className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded">
                <option value="25%">۲۵٪</option>
                <option value="50%">۵۰٪</option>
                <option value="75%">۷۵٪</option>
                <option value="100%">۱۰۰٪</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">موقعیت تصویر</label>
              <div className="flex gap-1">
                {[
                  ["right", AlignRight, "راست"],
                  ["center", AlignCenter, "وسط"],
                  ["left", AlignLeft, "چپ"],
                ].map(([alignment, Icon, title]) => (
                  <button
                    key={alignment}
                    type="button"
                    onClick={() => setImageAlign(alignment)}
                    title={title}
                    className={`flex-1 py-1.5 flex justify-center rounded border ${imageAlign === alignment ? "bg-brand-50 border-brand-300 text-brand-600" : "border-gray-200 hover:bg-gray-50"}`}
                  >
                    <Icon size={14} />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <button type="button" onClick={applyImageSettings} className="flex-1 py-2 bg-brand-600 text-white rounded-lg text-xs font-bold hover:bg-brand-700">
                اعمال تغییرات
              </button>
              <button type="button" onClick={() => setShowImageSettings(false)} className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-xs">
                انصراف
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
