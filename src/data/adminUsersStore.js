const API_URL = '/api';

// ==========================================
// مدیریت کاربران
// ==========================================
export const getUsers = async () => {
  try {
    const response = await fetch(`${API_URL}/get_users.php`);
    const text = await response.text();
    const data = JSON.parse(text);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error fetching users:', error);
    return [];
  }
};

export const addUser = async (user) => {
  try {
    const response = await fetch(`${API_URL}/save_user.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user)
    });
    return await response.json();
  } catch (error) {
    return { error: error.message };
  }
};

export const deleteUser = async (id) => {
  try {
    await fetch(`${API_URL}/delete_user.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });
  } catch (error) {
    console.error(error);
  }
};

export const loginUser = async (identifier, password) => {
  try {
    const response = await fetch(`${API_URL}/login.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier, password })
    });
    const text = await response.text();
    if (!text) return { success: false, message: 'پاسخ خالی از سرور' };
    try {
      return JSON.parse(text);
    } catch {
      return { success: false, message: 'پاسخ نامعتبر از سرور' };
    }
  } catch (error) {
    return { success: false, message: error.message };
  }
};

// ==========================================
// مدیریت لاگ فعالیت‌ها (متصل به دیتابیس)
// ==========================================
export const getActivityLogs = async () => {
  try {
    const response = await fetch(`${API_URL}/get_activity_logs.php`);
    const text = await response.text();
    const data = JSON.parse(text);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error fetching logs:', error);
    return [];
  }
};

export const logActivity = async (action, details = '') => {
  try {
    const currentUser = JSON.parse(sessionStorage.getItem('current_user') || '{}');
    await fetch(`${API_URL}/log_activity.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: currentUser.id || null,
        user_name: currentUser.name || 'ناشناس',
        action,
        details
      })
    });
  } catch (error) {
    console.error('Error logging activity:', error);
  }
};