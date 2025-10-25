/**
 * Admin Dashboard Module
 * Handles all admin functionality including CRUD operations and search
 */

const Admin = {
  // Store data in memory
  users: [],
  courses: [],
  blogs: [],

  /**
   * Initialize admin dashboard
   */
  init() {
    console.log("Initializing admin dashboard...");

    // Initialize data stores
    Admin.initializeData();

    // Setup navigation
    Admin.setupNavigation();

    // Setup event listeners
    Admin.setupEventListeners();

    // Load initial data
    Admin.loadDashboardData();

    console.log("Admin dashboard initialized");
  },

  /**
   * Initialize data with default values
   */
  initializeData() {
    // Load existing users or create default ones
    Admin.users = [
      {
        id: 1,
        name: "Admin User",
        email: "admin@edulearn.com",
        role: "admin",
        createdAt: new Date("2024-01-01"),
      },
      {
        id: 2,
        name: "John Instructor",
        email: "instructor@edulearn.com",
        role: "instructor",
        createdAt: new Date("2024-01-05"),
      },
      {
        id: 3,
        name: "Jane Student",
        email: "student@edulearn.com",
        role: "student",
        createdAt: new Date("2024-01-10"),
      },
    ];
  },

  /**
   * Setup navigation between sections
   */
  setupNavigation() {
    const navItems = document.querySelectorAll(".admin-nav-item");

    navItems.forEach((item) => {
      item.addEventListener("click", (e) => {
        e.preventDefault();

        // Remove active class from all items
        navItems.forEach((nav) => nav.classList.remove("active"));

        // Add active class to clicked item
        item.classList.add("active");

        // Show corresponding section
        const section = item.dataset.section;
        Admin.showSection(section);
      });
    });
  },

  /**
   * Show specific admin section
   */
  showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll(".admin-section");
    sections.forEach((section) => section.classList.remove("active"));

    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
      targetSection.classList.add("active");

      // Load section-specific data
      switch (sectionId) {
        case "users":
          Admin.loadUsers();
          break;
        case "courses":
          Admin.loadCourses();
          break;
        case "blogs":
          Admin.loadBlogs();
          break;
        case "orders":
          Admin.loadOrders();
          break;
      }
    }
  },

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    console.log("Setting up admin event listeners...");

    // Add User button
    document.addEventListener("click", (e) => {
      console.log("Click detected:", e.target);
      if (
        e.target.closest("#users .btn-primary") ||
        (e.target.textContent === "Add User" &&
          e.target.closest(".btn-primary"))
      ) {
        console.log("Add User button clicked");
        Admin.openAddUserModal();
      }
    });

    // Add Course button
    document.addEventListener("click", (e) => {
      if (
        e.target.closest("#addCourseBtn") ||
        e.target.id === "addCourseBtn" ||
        (e.target.textContent === "Add Course" &&
          e.target.closest(".btn-primary"))
      ) {
        console.log("Add Course button clicked");
        Admin.openAddCourseModal();
      }
    });

    // Add Post button
    document.addEventListener("click", (e) => {
      if (
        e.target.closest("#blogs .btn-primary") ||
        (e.target.textContent === "Add Post" &&
          e.target.closest(".btn-primary"))
      ) {
        console.log("Add Post button clicked");
        Admin.openAddPostModal();
      }
    });

    // Edit buttons
    document.addEventListener("click", (e) => {
      if (
        e.target.classList.contains("action-btn") &&
        e.target.classList.contains("edit")
      ) {
        const row = e.target.closest("tr");
        const type = row.closest("tbody").id;
        Admin.openEditModal(type, row);
      }
    });

    // Delete buttons
    document.addEventListener("click", (e) => {
      if (
        e.target.classList.contains("action-btn") &&
        e.target.classList.contains("delete")
      ) {
        const row = e.target.closest("tr");
        const type = row.closest("tbody").id;
        Admin.deleteItem(type, row);
      }
    });

    // Search inputs
    document.addEventListener("input", (e) => {
      if (e.target.type === "search") {
        const searchValue = e.target.value.toLowerCase();
        const tableBody = e.target.closest(".card").querySelector("tbody");
        Admin.searchTable(tableBody, searchValue);
      }
    });
  },

  /**
   * Load dashboard data
   */
  loadDashboardData() {
    // Fetch users from API for stats
    fetch('/api/auth/users')
      .then(response => response.json())
      .then(users => {
        // Update stats
        document.querySelector(".stat-users").textContent = users.length;
      })
      .catch(error => {
        console.error('Error loading users for stats:', error);
        document.querySelector(".stat-users").textContent = "0";
      });

    const courses = Data.getCourses();
    const orders = Storage.orders.get();

    // Update stats
    document.querySelector(".stat-courses").textContent = courses.length;
    document.querySelector(".stat-sales").textContent = UI.formatCurrency(
      orders.reduce((sum, order) => sum + order.total, 0)
    );
    document.querySelector(".stat-orders").textContent = orders.length;

    // Load recent orders
    Admin.loadRecentOrders();
  },

  /**
   * Load recent orders
   */
  loadRecentOrders() {
    const orders = Storage.orders.get();
    const tbody = document.getElementById("recentOrders");

    if (orders.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align: center; padding: var(--spacing-8); color: var(--color-gray-500);">
            No orders yet
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = orders
      .slice(0, 5)
      .map(
        (order) => `
      <tr>
        <td>#${order.id}</td>
        <td>${order.userName || "Unknown"}</td>
        <td>${order.items[0]?.title || "Course"}</td>
        <td>${UI.formatCurrency(order.total)}</td>
        <td>${UI.formatDate(order.createdAt)}</td>
        <td><span class="badge badge-success">Completed</span></td>
      </tr>
    `
      )
      .join("");
  },

  /**
   * Load users
   */
  loadUsers() {
    const tbody = document.querySelector("#users tbody");

    if (!tbody) return;

    // Fetch users from API
    fetch('/api/auth/users')
      .then(response => response.json())
      .then(users => {
        tbody.innerHTML = users
          .map(
            (user) => `
          <tr data-user-id="${user.id}">
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td><span class="badge badge-${
              user.role === "admin"
                ? "primary"
                : user.role === "instructor"
                ? "success"
                : "secondary"
            }">${user.role}</span></td>
            <td>${UI.formatDate(user.created_at)}</td>
            <td>
              <div class="table-actions">
                <button class="action-btn edit">Edit</button>
                <button class="action-btn delete">Delete</button>
              </div>
            </td>
          </tr>
        `
          )
          .join("");
      })
      .catch(error => {
        console.error('Error loading users:', error);
        tbody.innerHTML = '<tr><td colspan="5">Error loading users</td></tr>';
      });
  },

  /**
   * Load courses
   */
  loadCourses() {
    const courses = Data.getCourses();
    const tbody = document.getElementById("coursesList");

    tbody.innerHTML = courses
      .map(
        (course) => `
      <tr data-course-id="${course.id}">
        <td>${course.title}</td>
        <td>${course.category}</td>
        <td>${UI.formatCurrency(course.price)}</td>
        <td>${course.students || 0}</td>
        <td><span class="badge badge-success">Active</span></td>
        <td>
          <div class="table-actions">
            <button class="action-btn edit">Edit</button>
            <button class="action-btn delete">Delete</button>
          </div>
        </td>
      </tr>
    `
      )
      .join("");
  },

  /**
   * Load blogs
   */
  loadBlogs() {
    const blogs = Data.getBlogs();
    const tbody = document.getElementById("blogsList");

    tbody.innerHTML = blogs
      .map(
        (blog) => `
      <tr data-blog-id="${blog.id}">
        <td>${blog.title}</td>
        <td>${blog.category}</td>
        <td>${blog.author}</td>
        <td>${UI.formatDate(blog.date)}</td>
        <td>${blog.views || 0}</td>
        <td>
          <div class="table-actions">
            <button class="action-btn edit">Edit</button>
            <button class="action-btn delete">Delete</button>
          </div>
        </td>
      </tr>
    `
      )
      .join("");
  },

  /**
   * Load orders
   */
  loadOrders() {
    const orders = Storage.orders.get();
    const tbody = document.getElementById("ordersList");

    if (orders.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; padding: var(--spacing-8); color: var(--color-gray-500);">
            No orders yet
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = orders
      .map(
        (order) => `
      <tr data-order-id="${order.id}">
        <td>#${order.id}</td>
        <td>${order.userName || "Unknown"}</td>
        <td>${order.items.length} item(s)</td>
        <td>${UI.formatCurrency(order.total)}</td>
        <td>${UI.formatDate(order.createdAt)}</td>
        <td><span class="badge badge-success">Completed</span></td>
        <td>
          <div class="table-actions">
            <button class="action-btn edit">View</button>
            <button class="action-btn delete">Delete</button>
          </div>
        </td>
      </tr>
    `
      )
      .join("");
  },

  /**
   * Open Add User Modal
   */
  openAddUserModal() {
    console.log("Opening Add User Modal...");
    const modal = Admin.createModal("Add New User", Admin.getAddUserForm());
    document.body.appendChild(modal);
    Admin.showModal(modal);
  },

  /**
   * Open Add Course Modal
   */
  openAddCourseModal() {
    console.log("Opening Add Course Modal...");
    // Show the modal in the HTML
    const modal = document.getElementById('addCourseModal');
    if (modal) {
      modal.style.display = 'flex';
      setTimeout(() => modal.classList.add('active'), 10);
      Admin.setupModalEventListeners();
    }
  },

  /**
   * Open Add Post Modal
   */
  openAddPostModal() {
    console.log("Opening Add Post Modal...");
    const modal = Admin.createModal(
      "Add New Blog Post",
      Admin.getAddPostForm()
    );
    document.body.appendChild(modal);
    Admin.showModal(modal);
  },

  /**
   * Create modal
   */
  createModal(title, content) {
    console.log("Creating modal:", title);
    const modal = document.createElement("div");
    modal.className = "modal";
    modal.innerHTML = `
      <div class="modal-content">
        <div class="modal-header">
          <h2>${title}</h2>
          <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
          ${content}
        </div>
        <div class="modal-footer">
          <button class="btn btn-outline modal-cancel">Cancel</button>
          <button class="btn btn-primary modal-save">Save</button>
        </div>
      </div>
    `;

    // Add event listeners
    modal
      .querySelector(".modal-close")
      .addEventListener("click", () => Admin.hideModal(modal));
    modal
      .querySelector(".modal-cancel")
      .addEventListener("click", () => Admin.hideModal(modal));
    modal
      .querySelector(".modal-save")
      .addEventListener("click", () => Admin.handleModalSave(modal));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) Admin.hideModal(modal);
    });

    return modal;
  },

  /**
   * Show modal
   */
  showModal(modal) {
    console.log("Showing modal...");
    modal.style.display = "flex";
    setTimeout(() => modal.classList.add("active"), 10);
  },

  /**
   * Hide modal
   */
  hideModal(modal) {
    modal.classList.remove("active");
    setTimeout(() => {
      modal.remove();
    }, 300);
  },

  /**
   * Get Add User Form
   */
  getAddUserForm() {
    return `
      <form id="addUserForm">
        <div class="form-group">
          <label class="form-label required">Full Name</label>
          <input type="text" name="name" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label required">Email</label>
          <input type="email" name="email" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label required">Password</label>
          <input type="password" name="password" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label required">Role</label>
          <select name="role" class="form-input" required>
            <option value="">Select Role</option>
            <option value="student">Student</option>
            <option value="instructor">Instructor</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </form>
    `;
  },

  /**
   * Get Add Course Form
   */
  getAddCourseForm() {
    return `
      <form id="addCourseForm">
        <div class="form-group">
          <label class="form-label required">Course Title</label>
          <input type="text" name="title" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label required">Description</label>
          <textarea name="description" class="form-input" rows="4" required></textarea>
        </div>
        <div class="form-group">
          <label class="form-label required">Category</label>
          <select name="category" class="form-input" required>
            <option value="">Select Category</option>
            ${CONFIG.courseCategories
              .map((cat) => `<option value="${cat}">${cat}</option>`)
              .join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label required">Price</label>
          <input type="number" name="price" class="form-input" min="0" step="0.01" required>
        </div>
        <div class="form-group">
          <label class="form-label">Course Image URL</label>
          <input type="url" name="image" class="form-input">
        </div>
      </form>
    `;
  },

  /**
   * Get Add Post Form
   */
  getAddPostForm() {
    return `
      <form id="addPostForm">
        <div class="form-group">
          <label class="form-label required">Post Title</label>
          <input type="text" name="title" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label required">Content</label>
          <textarea name="content" class="form-input" rows="6" required></textarea>
        </div>
        <div class="form-group">
          <label class="form-label required">Category</label>
          <select name="category" class="form-input" required>
            <option value="">Select Category</option>
            ${CONFIG.blogCategories
              .map((cat) => `<option value="${cat}">${cat}</option>`)
              .join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Featured Image URL</label>
          <input type="url" name="image" class="form-input">
        </div>
        <div class="form-group">
          <label class="form-label">Excerpt</label>
          <textarea name="excerpt" class="form-input" rows="2"></textarea>
        </div>
      </form>
    `;
  },

  /**
   * Open Edit Modal
   */
  openEditModal(type, row) {
    const id = row.dataset[`${type.replace("List", "")}Id`];
    let title, form;

    switch (type) {
      case "usersList":
        title = "Edit User";
        form = Admin.getEditUserForm(row, id);
        break;
      case "coursesList":
        title = "Edit Course";
        form = Admin.getEditCourseForm(row);
        break;
      case "blogsList":
        title = "Edit Blog Post";
        form = Admin.getEditPostForm(row);
        break;
    }

    const modal = Admin.createModal(title, form);
    document.body.appendChild(modal);
    Admin.showModal(modal);
  },

  /**
   * Get Edit User Form
   */
  getEditUserForm(row, userId) {
    const cells = row.querySelectorAll("td");
    const currentRole = cells[2].textContent.toLowerCase();
    return `
      <form id="editUserForm" data-user-id="${userId}">
        <div class="form-group">
          <label class="form-label required">Full Name</label>
          <input type="text" name="name" class="form-input" value="${cells[0].textContent}" required>
        </div>
        <div class="form-group">
          <label class="form-label required">Email</label>
          <input type="email" name="email" class="form-input" value="${cells[1].textContent}" required>
        </div>
        <div class="form-group">
          <label class="form-label required">Role</label>
          <select name="role" class="form-input" required>
            <option value="student" ${currentRole === 'student' ? 'selected' : ''}>Student</option>
            <option value="instructor" ${currentRole === 'instructor' ? 'selected' : ''}>Instructor</option>
            <option value="admin" ${currentRole === 'admin' ? 'selected' : ''}>Admin</option>
          </select>
        </div>
      </form>
    `;
  },

  /**
   * Get Edit Course Form
   */
  getEditCourseForm(row) {
    const cells = row.querySelectorAll("td");
    return `
      <form id="editCourseForm">
        <div class="form-group">
          <label class="form-label required">Course Title</label>
          <input type="text" name="title" class="form-input" value="${
            cells[0].textContent
          }" required>
        </div>
        <div class="form-group">
          <label class="form-label required">Category</label>
          <select name="category" class="form-input" required>
            ${CONFIG.courseCategories
              .map((cat) => `<option value="${cat}">${cat}</option>`)
              .join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label required">Price</label>
          <input type="number" name="price" class="form-input" value="${cells[2].textContent.replace(
            "$",
            ""
          )}" required>
        </div>
      </form>
    `;
  },

  /**
   * Get Edit Post Form
   */
  getEditPostForm(row) {
    const cells = row.querySelectorAll("td");
    return `
      <form id="editPostForm">
        <div class="form-group">
          <label class="form-label required">Post Title</label>
          <input type="text" name="title" class="form-input" value="${
            cells[0].textContent
          }" required>
        </div>
        <div class="form-group">
          <label class="form-label required">Category</label>
          <select name="category" class="form-input" required>
            ${CONFIG.blogCategories
              .map((cat) => `<option value="${cat}">${cat}</option>`)
              .join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Author</label>
          <input type="text" name="author" class="form-input" value="${
            cells[2].textContent
          }">
        </div>
      </form>
    `;
  },

  /**
   * Delete item
   */
  deleteItem(type, row) {
    const id = parseInt(row.dataset[`${type.replace("List", "")}Id`]);
    const itemName = row.querySelector("td").textContent;

    UI.confirm(`Are you sure you want to delete "${itemName}"?`, () => {
      if (type === "usersList") {
        // Send delete request to API
        fetch(`/api/auth/users/${id}`, {
          method: 'DELETE',
        })
        .then(response => response.json())
        .then(data => {
          if (data.success) {
            // Remove row from table
            row.remove();
            UI.showToast("User deleted successfully", "success");
            // Update stats
            Admin.loadDashboardData();
          } else {
            UI.showToast(data.error || "Failed to delete user", "error");
          }
        })
        .catch(error => {
          console.error('Error deleting user:', error);
          UI.showToast("Failed to delete user", "error");
        });
      } else {
        // Handle other types (courses, blogs) - remove from data array
        if (type === "coursesList") {
          // In a real app, this would make an API call
        } else if (type === "blogsList") {
          // In a real app, this would make an API call
        }

        // Remove row
        row.remove();
        UI.showToast("Item deleted successfully", "success");

        // Update stats if needed
        Admin.loadDashboardData();
      }
    });
  },

  /**
   * Search table
   */
  searchTable(tbody, searchValue) {
    const rows = tbody.querySelectorAll("tr");

    rows.forEach((row) => {
      const text = row.textContent.toLowerCase();
      if (text.includes(searchValue)) {
        row.style.display = "";
      } else {
        row.style.display = "none";
      }
    });
  },

  /**
   * Handle modal form submission
   */
  handleModalSave(modal) {
    const form = modal.querySelector("form");
    if (!form) return;

    const formData = new FormData(form);
    const formType = form.id;

    // Basic validation
    const requiredFields = form.querySelectorAll("[required]");
    let isValid = true;

    requiredFields.forEach((field) => {
      if (!field.value.trim()) {
        isValid = false;
        field.style.borderColor = "var(--color-error)";
      } else {
        field.style.borderColor = "";
      }
    });

    if (!isValid) {
      UI.showToast("Please fill in all required fields", "error");
      return;
    }

    // Handle different form types
    switch (formType) {
      case "addUserForm":
        Admin.addUser(formData);
        break;
      case "addCourseForm":
        Admin.addCourse(formData);
        break;
      case "addPostForm":
        Admin.addPost(formData);
        break;
      case "editUserForm":
        Admin.editUser(formData, form.dataset.userId);
        break;
      case "editCourseForm":
        Admin.editCourse(formData);
        break;
      case "editPostForm":
        Admin.editPost(formData);
        break;
    }

    Admin.hideModal(modal);
  },

  /**
   * Add new user
   */
  addUser(formData) {
    const userData = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
      role: formData.get("role"),
    };

    // Send to API
    fetch('/api/auth/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    })
    .then(response => response.json())
    .then(data => {
      if (data.message) {
        UI.showToast("User added successfully!", "success");
        // Refresh users table
        Admin.loadUsers();
        Admin.loadDashboardData();
      } else {
        UI.showToast(data.error || "Failed to add user", "error");
      }
    })
    .catch(error => {
      console.error('Error adding user:', error);
      UI.showToast("Failed to add user", "error");
    });
  },

  /**
   * Add new course
   */
  addCourse(formData) {
    const course = {
      id: Date.now(),
      title: formData.get("title"),
      description: formData.get("description"),
      category: formData.get("category"),
      price: parseFloat(formData.get("price")),
      image: formData.get("image") || "https://via.placeholder.com/300x200",
      instructor: {
        name: "Admin",
        avatar:
          "https://ui-avatars.com/api/?name=Admin&background=4F46E5&color=fff",
      },
      rating: 4.5,
      reviewsCount: 0,
      students: 0,
      createdAt: new Date(),
    };

    // In a real app, this would make an API call
    UI.showToast("Course added successfully!", "success");

    // Refresh courses table
    Admin.loadCourses();
    Admin.loadDashboardData();
  },

  /**
   * Add new blog post
   */
  addPost(formData) {
    const post = {
      id: Date.now(),
      title: formData.get("title"),
      content: formData.get("content"),
      excerpt:
        formData.get("excerpt") ||
        formData.get("content").substring(0, 150) + "...",
      category: formData.get("category"),
      image: formData.get("image") || "https://via.placeholder.com/400x250",
      author: {
        name: "Admin",
        avatar:
          "https://ui-avatars.com/api/?name=Admin&background=4F46E5&color=fff",
      },
      date: new Date().toISOString().split("T")[0],
      readingTime: Math.ceil(formData.get("content").split(" ").length / 200),
      views: 0,
      createdAt: new Date(),
    };

    // In a real app, this would make an API call
    UI.showToast("Blog post added successfully!", "success");

    // Refresh blogs table
    Admin.loadBlogs();
  },

  /**
   * Edit user
   */
  editUser(formData, userId) {
    const userData = {
      name: formData.get("name"),
      email: formData.get("email"),
      role: formData.get("role"),
    };

    // Send update request to API
    fetch(`/api/auth/users/${userId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        UI.showToast("User updated successfully!", "success");
        // Refresh users table
        Admin.loadUsers();
      } else {
        UI.showToast(data.error || "Failed to update user", "error");
      }
    })
    .catch(error => {
      console.error('Error updating user:', error);
      UI.showToast("Failed to update user", "error");
    });
  },

  /**
   * Edit course
   */
  editCourse(formData) {
    // In a real app, this would make an API call
    UI.showToast("Course updated successfully!", "success");

    // Refresh courses table
    Admin.loadCourses();
  },

  /**
   * Edit post
   */
  editPost(formData) {
    // In a real app, this would make an API call
    UI.showToast("Blog post updated successfully!", "success");

    // Refresh blogs table
    Admin.loadBlogs();
  },
};

// Initialize admin when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", Admin.init);
} else {
  Admin.init();
}

// Export for use in other modules
if (typeof module !== "undefined" && module.exports) {
  module.exports = Admin;
}
