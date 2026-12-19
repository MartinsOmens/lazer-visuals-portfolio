
import { Icon } from "@iconify/react";
import { contactInfo } from "../_data/contactInfo";

export default function ContactInformation() {
  return (
    <div className="flex h-full flex-col bg-[#080A0D] px-6 py-12 text-white sm:px-10 sm:py-14 lg:px-12 lg:py-16">
      {/* Heading */}
      <div className="text-center">
        <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
          {contactInfo.heading}
        </h2>

        <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/70 sm:text-base">
          {contactInfo.description}
        </p>
      </div>

      {/* Information Grid */}
      <div className="mt-14 grid flex-1 grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 sm:gap-y-14 lg:mt-20">
        {contactInfo.details.map((item) => (
          <div
            key={item.id}
            className="flex flex-col items-center text-center"
          >
            {/* Icon */}
            <div className="mb-7 text-[#FF573D]">
              <Icon icon={item.icon} width={40} height={40} />
            </div>

            {/* Title */}
            <h3 className="text-base font-bold text-white sm:text-lg">
              {item.title}
            </h3>

            {/* Details */}
            <div className="mt-3 space-y-1">
              {item.lines.map((line) => (
                <p
                  key={line}
                  className="text-sm leading-6 text-white/65 sm:text-base"
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
