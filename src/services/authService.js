const authService = {
  login: async (email, password) => {
    const response = await fetch('http://localhost:8080/api/auth/user/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    if (response.ok) {
    return { success: true, message: "Login successful" };
  } else {
    const data = await response.json();
    return { success: false, message: data.message || "Login failed" };
  }
  },

  register: async (userData) => {
    const response = await fetch('http://localhost:8080/api/auth/user/register', {
      method: 'POST', 
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    if (response.ok) {
      return { success: true, message: "Registration successful" };
    }
    else {
      const data = await response.json();
      return { success: false, message: data.message || "Registration failed" };
    }
  },

  requestPasswordReset: async (email) => {
    const response = await fetch('http://localhost:8080/api/auth/password-reset/request', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    if (response.ok) {
      return { success: true };
    } else {
      const data = await response.json();
      return { success: false, message: data.message || "Failed to request password reset" };
    }
  },

  confirmPasswordReset: async (email, newPassword, otp) => {
    const response = await fetch('http://localhost:8080/api/auth/password-reset/confirm', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, newPassword, otp }),
    });

    if (response.ok) {
      return { success: true };
    } else {
      const data = await response.json();
      return { success: false, message: data.message || "Failed to confirm password reset" };
    }
  },
};

export default authService;
