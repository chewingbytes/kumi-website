import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function ContactSplitPlumbing() {
  return (
    <section className="relative w-full">
      {/* Background */}
      <div className="absolute inset-0 z-0" data-aos="fade-up-sm">
        <img
          src="/plumbercontact.png"
          alt="plumber"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Contact Info */}
          <div className="text-white space-y-8" data-aos="fade-right-sm">
            <div data-aos="fade-down-sm">
              <h2 className="text-4xl lg:text-7xl font-bold mb-4 text-balance text-[#f0f8ff]">
                Get Your Plumbing Fixed Today
              </h2>
              <p className="text-lg text-blue-100 leading-relaxed">
                Emergency repairs, routine maintenance, or new installations -
                we're here 24/7 to keep your water flowing.
              </p>
            </div>

            <div className="space-y-6" data-aos="fade-up-sm">
              <div className="flex items-start gap-4" data-aos="fade-left-sm">
                <div className="bg-blue-800 p-3 rounded-lg">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Call Us Now</h3>
                  <p className="text-blue-100">(555) 123-4567</p>
                  <p className="text-sm text-blue-200">
                    24/7 Emergency Service
                  </p>
                </div>
              </div>

              <div
                className="flex items-start gap-4"
                data-aos="fade-left-sm"
                data-aos-delay="100"
              >
                <div className="bg-blue-800 p-3 rounded-lg">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Email Us</h3>
                  <p className="text-blue-100">service@eliteplumbing.com</p>
                </div>
              </div>

              <div
                className="flex items-start gap-4"
                data-aos="fade-left-sm"
                data-aos-delay="200"
              >
                <div className="bg-blue-800 p-3 rounded-lg">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Visit Us</h3>
                  <p className="text-blue-100">
                    456 Water Street, Springfield, IL 62701
                  </p>
                </div>
              </div>

              <div
                className="flex items-start gap-4"
                data-aos="fade-left-sm"
                data-aos-delay="300"
              >
                <div className="bg-blue-800 p-3 rounded-lg">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Business Hours</h3>
                  <p className="text-blue-100">Mon-Fri: 7am - 7pm</p>
                  <p className="text-blue-100">Sat-Sun: 8am - 5pm</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div
            className="bg-[#f0f8ff] rounded-2xl shadow-2xl p-8 lg:p-10 relative z-10"
            data-aos="fade-left-sm"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Request a Free Quote
            </h3>
            <form className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    First Name
                  </label>
                  <Input id="firstName" placeholder="John" className="h-12" />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Last Name
                  </label>
                  <Input id="lastName" placeholder="Doe" className="h-12" />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  className="h-12"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Phone Number
                </label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="(555) 123-4567"
                  className="h-12"
                />
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Service Needed
                </label>
                <select
                  id="service"
                  className="w-full h-12 px-3 border border-gray-300 rounded-md"
                >
                  <option>Emergency Repair</option>
                  <option>Routine Maintenance</option>
                  <option>New Installation</option>
                  <option>Inspection</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Describe Your Issue
                </label>
                <Textarea
                  id="message"
                  placeholder="Tell us about your plumbing needs..."
                  className="min-h-28"
                />
              </div>

              <Button className="w-full h-12 text-base bg-blue-900 hover:bg-blue-800">
                Get Free Quote
              </Button>

              <p className="text-xs text-gray-500 text-center">
                We'll respond within 1 hour during business hours
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
