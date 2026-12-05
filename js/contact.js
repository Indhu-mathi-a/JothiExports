/**
 * JOTHI EXPORTS — Business Enquiry Form Validation & Real Submission Handler
 * Validates all required fields and submits via fetch() to the configured
 * email/backend endpoint. Never fabricates a success response.
 */
(function () {
  "use strict";

  const form = document.getElementById("enquiryForm");
  if (!form) return;

  const submitBtn = document.getElementById("submitEnquiryBtn");
  const statusBox = document.getElementById("formStatus");
  const config = window.JOTHI_CONFIG || {
    email: "jothiexports2026@gmail.com",
    whatsappNumber: "917639099529",
    contactEndpoint: "https://formsubmit.co/ajax/jothiexports2026@gmail.com"
  };

  const fields = {
    fullName: {
      el: document.getElementById("fullName"),
      validate: function (val) {
        if (!val.trim()) return "Please enter your full name.";
        if (val.trim().length < 2) return "Name must be at least 2 characters.";
        return "";
      }
    },
    companyName: {
      el: document.getElementById("companyName"),
      validate: function (val) {
        if (!val.trim()) return "Please enter your company or organization name.";
        return "";
      }
    },
    email: {
      el: document.getElementById("email"),
      validate: function (val) {
        const trimmed = val.trim();
        if (!trimmed) return "Please enter your email address.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
          return "Please enter a valid email address.";
        }
        return "";
      }
    },
    phone: {
      el: document.getElementById("phone"),
      validate: function (val) {
        const trimmed = val.trim();
        if (!trimmed) return "Please enter your phone or WhatsApp number.";
        if (!/^[+\d\s().-]{7,22}$/.test(trimmed)) {
          return "Please enter a valid phone number including country code.";
        }
        return "";
      }
    },
    country: {
      el: document.getElementById("country"),
      validate: function (val) {
        if (!val.trim()) return "Please enter your country.";
        return "";
      }
    },
    subject: {
      el: document.getElementById("subject"),
      validate: function (val) {
        if (!val.trim()) return "Please provide a brief enquiry subject.";
        return "";
      }
    },
    message: {
      el: document.getElementById("message"),
      validate: function (val) {
        if (!val.trim()) return "Please describe your production or business enquiry.";
        if (val.trim().length < 15) return "Please share at least 15 characters about your requirements.";
        return "";
      }
    }
  };

  function showFieldError(fieldObj, message) {
    const errorEl = document.getElementById(fieldObj.el.id + "Error");
    if (message) {
      fieldObj.el.classList.add("is-invalid");
      fieldObj.el.setAttribute("aria-invalid", "true");
    } else {
      fieldObj.el.classList.remove("is-invalid");
      fieldObj.el.removeAttribute("aria-invalid");
    }
    if (errorEl) {
      errorEl.textContent = message;
    }
  }

  function clearStatus() {
    if (!statusBox) return;
    statusBox.className = "form-status";
    statusBox.innerHTML = "";
  }

  function showStatus(type, htmlContent) {
    if (!statusBox) return;
    statusBox.className = "form-status is-visible form-status--" + type;
    statusBox.innerHTML = htmlContent;
    statusBox.focus();
  }

  // Live validation on blur / input after first error
  Object.keys(fields).forEach(function (key) {
    const fieldObj = fields[key];
    if (!fieldObj.el) return;

    fieldObj.el.addEventListener("blur", function () {
      const msg = fieldObj.validate(fieldObj.el.value);
      showFieldError(fieldObj, msg);
    });

    fieldObj.el.addEventListener("input", function () {
      if (fieldObj.el.classList.contains("is-invalid")) {
        const msg = fieldObj.validate(fieldObj.el.value);
        showFieldError(fieldObj, msg);
      }
    });
  });

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    clearStatus();

    // Validate all fields
    let firstInvalid = null;
    let isValid = true;

    Object.keys(fields).forEach(function (key) {
      const fieldObj = fields[key];
      const msg = fieldObj.validate(fieldObj.el.value);
      showFieldError(fieldObj, msg);
      if (msg && !firstInvalid) {
        firstInvalid = fieldObj.el;
        isValid = false;
      }
    });

    if (!isValid) {
      if (firstInvalid) firstInvalid.focus();
      showStatus(
        "error",
        "Please review the highlighted fields above before submitting your enquiry."
      );
      return;
    }

    // Prevent automated honeypot spam if filled
    const honeypot = document.getElementById("websiteField");
    if (honeypot && honeypot.value.trim() !== "") {
      return;
    }

    const originalLabel = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending Enquiry...";

    const payload = {
      name: fields.fullName.el.value.trim(),
      company: fields.companyName.el.value.trim(),
      email: fields.email.el.value.trim(),
      phone: fields.phone.el.value.trim(),
      country: fields.country.el.value.trim(),
      _subject: "JOTHI EXPORTS Business Enquiry: " + fields.subject.el.value.trim(),
      subject: fields.subject.el.value.trim(),
      message: fields.message.el.value.trim(),
      _template: "table"
    };

    try {
      if (window.location.protocol === "file:") {
        throw new Error(
          "Direct local file preview cannot deliver AJAX requests. Please open via an HTTP/HTTPS web server, or reach us directly via email or WhatsApp below."
        );
      }

      const response = await fetch(config.contactEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json().catch(function () {
        return {};
      });

      const okFlag =
        response.ok &&
        (data.success === true || data.success === "true" || data.ok === true);

      if (!okFlag) {
        const serverReason =
          data.message ||
          "The mail delivery service could not process your request right now (HTTP " +
            response.status +
            ").";
        throw new Error(serverReason);
      }

      form.reset();
      showStatus(
        "success",
        "<strong>Thank you. Your enquiry has been delivered to JOTHI EXPORTS.</strong><br>Our team will review your requirements and respond via email or telephone shortly."
      );
    } catch (err) {
      const safeReason =
        err && err.message
          ? err.message
          : "Network error while contacting the enquiry service.";
      const mailSubject = encodeURIComponent(
        "Business Enquiry: " + (fields.subject.el ? fields.subject.el.value.trim() : "")
      );
      const waText = encodeURIComponent(
        "Hello JOTHI EXPORTS, I would like to discuss a business enquiry (" +
          (fields.subject.el ? fields.subject.el.value.trim() : "Production Enquiry") +
          ")."
      );

      showStatus(
        "error",
        "<strong>Unable to complete online form delivery:</strong> " +
          escapeHtml(safeReason) +
          '<br><span style="display:inline-block;margin-top:0.5rem;">You can send your enquiry directly via <a href="mailto:' +
          config.email +
          "?subject=" +
          mailSubject +
          '">' +
          config.email +
          '</a> or <a href="https://wa.me/' +
          config.whatsappNumber +
          "?text=" +
          waText +
          '" target="_blank" rel="noopener noreferrer">WhatsApp (+91 76390 99529)</a>.</span>'
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalLabel;
    }
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
})();

