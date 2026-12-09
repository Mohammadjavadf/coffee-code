import Button from '../components/ui/Button';
import SEO from '../components/ui/SEO';

export default function NotFound() {
  return (
    <div className="container-custom section-padding text-center">
      <SEO 
  title="صفحه پیدا نشد"
  description="صفحه مورد نظر شما در Coffee Code پیدا نشد."
  path="/404"
/>
      <div className="text-8xl mb-6">☕</div>
      <h1 className="text-5xl font-bold text-coffee-900 mb-4">۴۰۴</h1>
      <p className="text-coffee-600 mb-8">این صفحه پیدا نشد... شاید قهوه‌ات سرد شده!</p>
      <Button to="/" variant="primary">بازگشت به خانه</Button>
    </div>
  );
}