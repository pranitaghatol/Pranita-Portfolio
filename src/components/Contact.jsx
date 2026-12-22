import React from "react";
import { Button, TextField } from "@mui/material";
import { Mail, MapPin, Send, MessageCircle, ArrowUpRight } from "lucide-react";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting me!");
  };

  return (
    <section id="contact" className="bg-emerald-50/40 px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-6 text-center">
          <span className="inline-block rounded-full bg-teal-100 px-3 py-1 text-[10px] font-semibold text-teal-700">
            LET'S CONNECT
          </span>

          <h2 className="mt-2 text-2xl font-bold text-gray-900">
            Get In Touch
          </h2>

          <div className="mx-auto mt-2 h-1 w-28 rounded-full bg-teal-600" />

          <p className="mt-2 text-xs text-gray-500">
            Have a project in mind or looking for a frontend developer? I'd love
            to hear from you!
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
          {/* Left Card */}
          <div className="rounded-xl bg-gradient-to-br from-teal-700 to-emerald-600 p-3.5 text-white shadow-md md:col-span-2">
            <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white/15">
              <MessageCircle size={18} />
            </div>

            <h3 className="text-base font-bold">Let's Talk!</h3>

            <p className="mt-1.5 text-xs leading-5 text-teal-50">
              I'm always open to discussing new projects, creative ideas, and
              exciting opportunities.
            </p>

            {/* Email */}
            <a
              href="mailto:pranitaghatol12@gmail.com"
              className="mt-3 flex items-center gap-2 rounded-lg bg-white/10 p-2 transition hover:bg-white/20"
            >
              <Mail size={16} />
              <div className="min-w-0 flex-1">
                <p className="text-[10px] text-teal-100">Email Me</p>
                <p className="break-all text-[11px] font-semibold">
                  pranitaghatol12@gmail.com
                </p>
              </div>
              <ArrowUpRight size={14} />
            </a>

            {/* Location */}
            <div className="mt-2 flex items-center gap-2 rounded-lg bg-white/10 p-2">
              <MapPin size={16} />
              <div>
                <p className="text-[10px] text-teal-100">Location</p>
                <p className="text-xs font-semibold">
                  Nagpur, Maharashtra, India
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-3">
              <p className="mb-2 text-xs font-semibold text-teal-50">
                Connect with me
              </p>

              <div className="flex gap-2">
                <a
                  href="https://github.com/pranitaghatol"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 transition hover:bg-white hover:text-teal-700"
                >
                  <GitHubIcon fontSize="small" />
                </a>

                <a
                  href="https://linkedin.com/in/pranita-ghatol-4b2047179"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 transition hover:bg-white hover:text-teal-700"
                >
                  <LinkedInIcon fontSize="small" />
                </a>
              </div>
            </div>

            {/* Availability */}
            <div className="mt-3 flex items-center gap-2 border-t border-white/20 pt-3">
              <span className="h-2 w-2 rounded-full bg-lime-300" />
              <p className="text-[11px] text-teal-50">
                Open to new opportunities
              </p>
            </div>
          </div>

          {/* Right Card */}
          <div className="rounded-xl border border-teal-100 bg-white p-3.5 shadow-md md:col-span-3 sm:p-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-teal-700">
              Contact Form
            </span>

            <h3 className="mt-1 text-base font-bold text-gray-900">
              Send Me a Message
            </h3>

            <p className="mt-1 mb-3 text-xs text-gray-500">
              Fill out the form below. I'll get back to you soon!
            </p>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {/* Name and Email */}
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <TextField
                  label="Your Name"
                  name="name"
                  placeholder="Enter your name"
                  fullWidth
                  required
                  size="small"
                  sx={fieldStyle}
                />

                <TextField
                  label="Your Email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  fullWidth
                  required
                  size="small"
                  sx={fieldStyle}
                />
              </div>

              {/* Subject */}
              <TextField
                label="Subject"
                name="subject"
                placeholder="What is this regarding?"
                fullWidth
                required
                size="small"
                sx={fieldStyle}
              />

              {/* Message */}
              <TextField
                label="Your Message"
                name="message"
                placeholder="Write your message here..."
                multiline
                rows={4}
                fullWidth
                required
                size="small"
                sx={{ fieldStyle, marginTop: "12px" }}
              />

              {/* Submit Button */}
              <Button
                type="submit"
                variant="contained"
                fullWidth
                endIcon={<Send size={15} />}
                sx={{
                  py: 1,
                  borderRadius: "8px",
                  textTransform: "none",
                  fontSize: "12px",
                  fontWeight: 600,
                  marginTop: "12px",
                  background: "linear-gradient(135deg, #0f766e, #059669)",
                  boxShadow: "none",
                  "&:hover": {
                    background: "linear-gradient(135deg, #115e59, #047857)",
                  },
                }}
              >
                Send Message
              </Button>

              <p className="text-center text-[10px] text-gray-400 mt-2">
                Thank you for visiting my portfolio. I look forward to hearing
                from you!
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const fieldStyle = {
  "& .MuiInputBase-root": {
    fontSize: "12px",
    borderRadius: "8px",
  },
  "& .MuiInputLabel-root": {
    fontSize: "12px",
  },
  "& .MuiOutlinedInput-root.Mui-focused fieldset": {
    borderColor: "#0d9488",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#0f766e",
  },
};

export default Contact;
