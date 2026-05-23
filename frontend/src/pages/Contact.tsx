import './Contact.css'

export default function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const mailto = `mailto:your@email.com?subject=${encodeURIComponent(data.get('subject') as string)}&body=${encodeURIComponent(data.get('message') as string)}`
    window.location.href = mailto
  }

  return (
    <main className="contact-page">
      <h1>Contact</h1>
      <p className="contact-intro">
        Interested in a piece or have a question? Send me a message.
      </p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input type="text" name="name" required placeholder="Your name" />
        </label>
        <label>
          Subject
          <input type="text" name="subject" required placeholder="What's this about?" />
        </label>
        <label>
          Message
          <textarea name="message" required rows={6} placeholder="Your message..." />
        </label>
        <button type="submit">Send Message</button>
      </form>
    </main>
  )
}
