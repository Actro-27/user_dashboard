$(function () {
  const demoUsers = [
    { username: "alice", fullname: "Alice Johnson", email: "alice@example.com" },
    { username: "bob", fullname: "Bob Smith", email: "bob@example.com" },
    { username: "charlie", fullname: "Charlie Brown", email: "charlie@example.com" }
  ];

  let users = [...demoUsers];

  const modalEl = document.getElementById("newUserModal");
  const modal = new bootstrap.Modal(modalEl);

  function renderUsers() {
    const $tbody = $("#userTbody");
    $tbody.empty();

    if (users.length === 0) {
      $tbody.append(
        `<tr><td colspan="3" class="text-center text-muted py-4">No users yet</td></tr>`
      );
      return;
    }

    users.forEach((u) => {
      $tbody.append(`
        <tr>
          <td><span class="fw-semibold">${escapeHtml(u.username)}</span></td>
          <td>${escapeHtml(u.fullname)}</td>
          <td><a href="mailto:${escapeAttr(u.email)}">${escapeHtml(u.email)}</a></td>
        </tr>
      `);
    });
  }

  function showToast(message, type = "success") {
    const html = `
      <div class="alert alert-${type} alert-dismissible fade show" role="alert">
        ${escapeHtml(message)}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>
    `;
    $("#toastArea").html(html);
  }

  function clearForm() {
    $("#newUserForm")[0].reset();
    $("#username, #fullname, #email").removeClass("is-invalid");
  }

  function validate() {
    let ok = true;

    const $username = $("#username");
    const $fullname = $("#fullname");
    const $email = $("#email");

    const username = $.trim($username.val());
    const fullname = $.trim($fullname.val());
    const email = $.trim($email.val());

    if (username === "") { $username.addClass("is-invalid"); ok = false; } else { $username.removeClass("is-invalid"); }
    if (fullname === "") { $fullname.addClass("is-invalid"); ok = false; } else { $fullname.removeClass("is-invalid"); }

    const emailOk = email !== "" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) { $email.addClass("is-invalid"); ok = false; } else { $email.removeClass("is-invalid"); }

    const exists = users.some(u => u.username.toLowerCase() === username.toLowerCase());
    if (ok && exists) {
      $username.addClass("is-invalid");
      $username.next(".invalid-feedback").text("This username already exists.");
      ok = false;
    } else {
      $username.next(".invalid-feedback").text("Please enter username.");
    }

    return ok;
  }

  function escapeHtml(s) {
    return String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }
  function escapeAttr(s) {
    return escapeHtml(s).replaceAll("`", "&#096;");
  }

  $("#openModalBtn").on("click", function () {
    clearForm();
    modal.show();
  });

  $("#resetDemoBtn").on("click", function () {
    users = [...demoUsers];
    renderUsers();
    showToast("Reset to demo users.", "secondary");
  });

  $("#newUserForm").on("submit", function (e) {
    e.preventDefault();

    if (!validate()) return;

    const newUser = {
      username: $.trim($("#username").val()),
      fullname: $.trim($("#fullname").val()),
      email: $.trim($("#email").val())
    };

    users.push(newUser);      // Create a new user
    renderUsers();            // Display the user in the list
    clearForm();              // Clear the form
    modal.hide();             // Close dialog

    showToast("New user added successfully!");
  });

  $("#username, #fullname, #email").on("input", function () {
    $(this).removeClass("is-invalid");
  });

  renderUsers();
});
