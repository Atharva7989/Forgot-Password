const authService = {
  login: async (email, password) => {
    await new Promise((r) => setTimeout(r, 1000));

    if (password === "password123") {
      return { success: true };
    }

    return { success: false, message: "Invalid credentials" };
  },

  requestPasswordReset: async (email) => {
    await new Promise((r) => setTimeout(r, 1000));
    return { success: true };
  },

  confirmPasswordReset: async (token, newPassword) => {
    await new Promise((r) => setTimeout(r, 1000));
    return { success: true };
  },
};

export default authService;
