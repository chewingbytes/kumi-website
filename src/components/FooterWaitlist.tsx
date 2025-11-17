import { toast } from "sonner";
import { Toaster } from "sonner";

export function FooterWaitlist() {
  return (
    <div
      className="w-full z-20 bg-white/10 backdrop-blur-md border-t border-white/20 py-8 px-6
         relative mt-6 md:absolute md:bottom-0 md:left-0 md:mt-0"
    >
      <Toaster />
      <div className="max-w-xl mx-auto text-center">
        <h3
          className="text-2xl font-bold mb-4 text-white italic"
          data-aos="fade-up-sm"
          data-aos-delay=""
        >
          Join the Waiting List
        </h3>
        <p
          className="text-gray-300 text-sm mb-6"
          data-aos="fade-up-sm"
          data-aos-delay="100"
        >
          Be the first to try our builder when it launches.
        </p>

        <form
          className="flex flex-col sm:flex-row gap-3 justify-center"
          onSubmit={async (e: React.FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            const form = e.currentTarget;
            const emailInput = form.querySelector(
              'input[type="email"]'
            ) as HTMLInputElement;
            const email = emailInput.value.trim();

            if (!email) {
              alert("Please enter a valid email.");
              return;
            }

            try {
              const res = await fetch("/api/waiting-list", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
              });

              const data = await res.json();

              if (res.ok) {
                toast("Thanks! You’re now on the waiting list.");
                emailInput.value = "";
              } else {
                alert(data.error || "Something went wrong.");
              }
            } catch (err) {
              console.error(err);
              alert("Server error. Please try again later.");
            }
          }}
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-3 rounded-xl bg-white/10 text-white border border-white/20 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F88379] transition-all duration-200 flex-1"
            required
            data-aos="fade-right-sm"
            data-aos-delay="200"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-[#F88379] hover:bg-[#F88379]/80 rounded-xl font-semibold text-white transition"
            data-aos="fade-left-sm"
            data-aos-delay="200"
          >
            Join Waitlist
          </button>
        </form>
      </div>
    </div>
  );
}
