module.exports = {
  validUsers: [
    {
      username: "standard_user",
      password: "secret_sauce",
      description: "Standard User",
    },
    {
      username: "performance_glitch_user",
      password: "secret_sauce",
      description: "Performance Glitch User",
    },
  ],

  invalidUsers: [
    {
      username: "locked_out_user",
      password: "secret_sauce",
      description: "Locked Out User",
    },
    {
      username: "problem_user",
      password: "secret_sauce",
      description: "Problem User",
    },
    {
      username: "visual_user",
      password: "secret_sauce",
      description: "Visual User",
    },
  ],
  errorMessages: {
    USERNAME_REQUIRED: "Epic sadface: Username is required",
    PASSWORD_REQUIRED: "Epic sadface: Password is required",
    LOCKED_OUT: "Epic sadface: Sorry, this user has been locked out.",
  },

  pageTitles: {
    INVENTORY: "Swag Labs",
    LOGIN: "Swag Labs",
  },

  visual: {
    FAILURE_CLASS: "visual_failure",
  },
};
