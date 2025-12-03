import React, { useState } from "react";
import emailjs from "emailjs-com";
import toast, { Toaster } from "react-hot-toast";

export const Contact = () => {
    const [loading, setLoading] = useState(false);

    const sendEmail = async (e) => {
        e.preventDefault();
        if (loading) return;

        setLoading(true);

        try {
            await emailjs.sendForm(
                "service_0ljdyys",
                "template_sj0oltm",
                e.target,
                "C_obTEGutQhc_UoAZ"
            );
            e.target.reset();
            toast.success("Message sent successfully! 🎉");
        } catch (error) {
            console.error(error);
            toast.error("Failed to send message. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="container mx-auto px-6 md:px-20 lg:px-32 py-16">
            <Toaster position="top-right" reverseOrder={false} />
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
                Contact{" "}
                <span className="underline underline-offset-4 decoration-2 font-normal">
                    Us
                </span>
            </h2>

            <p className="text-gray-500 text-center max-w-2xl mx-auto mb-10">
                Real stories from people who found their perfect home with us
            </p>
            <div className="flex flex-col lg:flex-row gap-10">
                {/* Contact Form */}
                <form
                    onSubmit={sendEmail}
                    className="flex-1 bg-white shadow-lg rounded-2xl px-8 py-10"
                >
                    <div className="mb-5">
                        <label className="block text-gray-700 mb-1">Your Name</label>
                        <input
                            type="text"
                            name="user_name"
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>

                    <div className="mb-5">
                        <label className="block text-gray-700 mb-1">Your Email</label>
                        <input
                            type="email"
                            name="user_email"
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>

                    <div className="mb-5">
                        <label className="block text-gray-700 mb-1">Subject</label>
                        <input
                            type="text"
                            name="subject"
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>

                    <div className="mb-5">
                        <label className="block text-gray-700 mb-1">Message</label>
                        <textarea
                            name="message"
                            rows="5"
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition ${loading ? "opacity-70 cursor-not-allowed" : ""
                            }`}
                    >
                        {loading ? "Sending..." : "Send Message"}
                    </button>
                </form>

                {/* Google Map */}
                <div className="flex-1 rounded-2xl overflow-hidden shadow-lg">
                    <iframe
                        title="B.Laban Location"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3455.123456!2d31.2379976!3d30.0504927!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1458418d121fcd5f%3A0x96d9cfdb15144730!2sB.Laban!5e0!3m2!1sen!2seg!4v1700000000"
                        width="100%"
                        height="100%"
                        style={{ minHeight: "400px", border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                    ></iframe>
                </div>

            </div>
        </section>
    );
};
