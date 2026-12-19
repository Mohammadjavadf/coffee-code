const API_URL = '/api';

export const getMessages = async () => {
  try {
    const response = await fetch(`${API_URL}/get_messages.php`);
    const text = await response.text();
    if (!text) return [];
    try {
      const data = JSON.parse(text);
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  } catch  {
    return [];
  }
};

export const addMessage = async (message) => {
  try {
    const response = await fetch(`${API_URL}/save_message.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message)
    });
    const text = await response.text();
    if (!text) return { success: false };
    try {
      return JSON.parse(text);
    } catch {
      return { success: false };
    }
  } catch (error) {
    return { error: error.message };
  }
};

export const markAsRead = async (id) => {
  try {
    await fetch(`${API_URL}/mark_message_read.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });
  } catch (error) {
    console.error(error);
  }
};

export const deleteMessage = async (id) => {
  try {
    await fetch(`${API_URL}/delete_message.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });
  } catch (error) {
    console.error(error);
  }
};