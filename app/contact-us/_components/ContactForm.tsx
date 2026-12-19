export default function ContactForm() {
  return (
    <div className="w-full" id="contact-form">
      {/* Heading */}
      <h2 className="font-serif text-3xl font-bold tracking-tight text-[#111] sm:text-4xl">
        Send us a note
      </h2>

      <p className="mt-4 max-w-xl text-sm leading-7 text-black/55 sm:text-base">
        Have something in mind? Tell us about your project, ask a question, or
        simply say hello. We'd love to hear from you.
      </p>

      {/* Form */}
      <form className="mt-9 space-y-5">
        <div>
          <label htmlFor="name" className="sr-only">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Name *"
            required
            autoComplete="name"
            className="h-14 w-full border border-black/15 bg-white px-4 text-sm text-black outline-none transition-colors placeholder:text-black/40 focus:border-[#FF573D]"
          />
        </div>

        <div>
          <label htmlFor="email" className="sr-only">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Email Address *"
            required
            autoComplete="email"
            className="h-14 w-full border border-black/15 bg-white px-4 text-sm text-black outline-none transition-colors placeholder:text-black/40 focus:border-[#FF573D]"
          />
        </div>

        <div>
          <label htmlFor="subject" className="sr-only">
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            placeholder="Subject"
            className="h-14 w-full border border-black/15 bg-white px-4 text-sm text-black outline-none transition-colors placeholder:text-black/40 focus:border-[#FF573D]"
          />
        </div>

        <div>
          <label htmlFor="message" className="sr-only">
            Comment or Message
          </label>
          <textarea
            id="message"
            name="message"
            placeholder="Comment or Message *"
            required
            rows={7}
            className="min-h-52 w-full resize-y border border-black/15 bg-white px-4 py-4 text-sm text-black outline-none transition-colors placeholder:text-black/40 focus:border-[#FF573D]"
          />
        </div>

        <button
          type="submit"
          className="inline-flex min-w-48 items-center justify-center bg-[#FF573D] px-8 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#e94830] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF573D]"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
