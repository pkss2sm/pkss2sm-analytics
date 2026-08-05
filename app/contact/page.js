export default function ContactPage() {
  return (
    <main className="contact-page">
      <h1>Contact Us</h1>
      <p>If you have questions or feedback, please reach out to us below.</p>

      <section className="contact-details">
        <div>
          <h2>Email</h2>
          <p>support@example.com</p>
        </div>
        <div>
          <h2>Phone</h2>
          <p>+1 234 567 8900</p>
        </div>
      </section>

      <form className="contact-form">
        <label>
          Name
          <input type="text" name="name" placeholder="Your name" />
        </label>
        <label>
          Email
          <input type="email" name="email" placeholder="you@example.com" />
        </label>
        <label>
          Message
          <textarea name="message" rows="5" placeholder="Your message" />
        </label>
        <button type="submit">Send Message</button>
      </form>
    </main>
  );
}
