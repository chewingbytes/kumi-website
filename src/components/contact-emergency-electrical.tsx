import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Phone, Zap, AlertCircle, Clock, Mail, MapPin } from "lucide-react";

export default function ContactEmergencyElectrical() {
  return (
    <section className="w-full bg-linear-to-br from-yellow-50 via-amber-50 to-orange-50 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-9xl mx-auto">
          {/* Emergency Banner */}
          <div
            className="bg-linear-to-r from-red-600 to-orange-600 rounded-2xl p-8 mb-8 shadow-2xl"
            data-aos="zoom-in-sm"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4 text-white" data-aos="fade-right-sm">
                <div className="bg-white/20 p-4 rounded-full animate-pulse">
                  <AlertCircle className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-1">
                    24/7 Emergency Service
                  </h3>
                  <p className="text-red-100">
                    Power outage? Electrical emergency? We're here to help!
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-2" data-aos="fade-left-sm">
                <p className="text-white text-sm font-semibold">Emergency Hotline</p>
                <div className="bg-white text-red-600 px-6 py-3 rounded-lg">
                  <p className="text-3xl font-bold">(555) 911-ELEC</p>
                </div>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white text-red-600 hover:bg-red-50 border-0"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </Button>
              </div>
            </div>
          </div>

          <div
            className="grid lg:grid-cols-2 gap-8 border-y-4 border-amber-500 bg-white rounded-2xl shadow-lg"
            data-aos="fade-up-sm"
          >
            {/* Left Content */}
            <div className="" data-aos="fade-right-sm">
              <div className="p-8 mb-6">
                <div className="flex items-center gap-3 mb-6">
                  <h2 className="text-4xl font-bold text-gray-900">
                    Expert Electrical Services
                  </h2>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  From routine inspections to complex installations, our licensed
                  electricians provide safe, reliable service for your home or business.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-3" data-aos="fade-left-sm">
                    <Clock className="w-5 h-5 text-amber-600 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Fast Response Time</h4>
                      <p className="text-gray-600 text-sm">Same-day service available for urgent issues</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3" data-aos="fade-left-sm" data-aos-delay="100">
                    <Zap className="w-5 h-5 text-amber-600 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Licensed & Certified</h4>
                      <p className="text-gray-600 text-sm">Fully insured master electricians</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6 mt-12" data-aos="fade-up-sm">
                  <div className="flex items-start gap-4" data-aos="fade-left-sm">
                    <div className="bg-[#E17100] p-3 rounded-lg">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Call Us Now</h3>
                      <p className="text-[#747D89]">(555) 123-4567</p>
                      <p className="text-sm text-[#747D89]">Office Number</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4" data-aos="fade-left-sm" data-aos-delay="100">
                    <div className="bg-[#E17100] p-3 rounded-lg">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Email Us</h3>
                      <p className="text-[#747D89]">service@expertelectrical.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4" data-aos="fade-left-sm" data-aos-delay="200">
                    <div className="bg-[#E17100] p-3 rounded-lg">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Visit Us</h3>
                      <p className="text-[#747D89]">456 Water Street, Springfield, IL 62701</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4" data-aos="fade-left-sm" data-aos-delay="300">
                    <div className="bg-[#E17100] p-3 rounded-lg">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Business Hours</h3>
                      <p className="text-[#747D89]">Mon-Fri: 7am - 7pm</p>
                      <p className="text-[#747D89]">Sat-Sun: 8am - 5pm</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="p-8 lg:p-10" data-aos="fade-left-sm">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Schedule Service</h3>
              <p className="text-gray-600 mb-6">Get a free estimate for non-emergency work</p>

              <form className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <Input id="firstName" placeholder="John" className="h-11" />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <Input id="lastName" placeholder="Smith" className="h-11" />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <Input id="phone" type="tel" placeholder="(555) 000-0000" className="h-11" />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <Input id="email" type="email" placeholder="john@example.com" className="h-11" />
                </div>

                <div>
                  <label htmlFor="serviceNeeded" className="block text-sm font-medium text-gray-700 mb-2">Service Needed</label>
                  <select id="serviceNeeded" className="w-full h-11 px-3 border border-gray-300 rounded-md">
                    <option>Select a service</option>
                    <option>Electrical Repair</option>
                    <option>Panel Upgrade</option>
                    <option>New Installation</option>
                    <option>Safety Inspection</option>
                    <option>Lighting Installation</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Is this an emergency?</label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="emergency" value="yes" className="w-4 h-4" />
                      <span className="text-sm">Yes - Call me ASAP</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="emergency" value="no" className="w-4 h-4" defaultChecked />
                      <span className="text-sm">No - Schedule service</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label htmlFor="preferredDate" className="block text-sm font-medium text-gray-700 mb-2">Preferred Date</label>
                  <Input id="preferredDate" type="date" className="h-11" />
                </div>

                <Button className="w-full h-12 text-base bg-amber-600 hover:bg-amber-700">
                  Request Service
                </Button>

                <p className="text-xs text-gray-500 text-center">
                  For emergencies, please call our 24/7 hotline above
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
