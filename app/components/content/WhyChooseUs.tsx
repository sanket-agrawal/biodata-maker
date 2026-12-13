import { CheckCircle2 } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    "Easy to Use: Fill in your details and your biodata is ready in minutes",
    "16+ Designer Templates: Handcrafted traditional, royal & modern layouts",
    "Custom Photo Cropper: Upload, crop & choose rounded, arch, circle, or oval frames",
    "Print-Ready PDF Download: Crisp A4 PDF + native Vector Print support",
    "HD Image Export: Download crisp PNG & JPG ready for WhatsApp sharing",
    "Custom Fields: Add extra family, horoscope, or expectation fields anytime",
    "Live Template Switching: Preview your details across every design instantly",
    "Multiple Languages: Available in English, Hindi, Marathi, Gujarati, Kannada & Telugu",
    "Instant Download: Download immediately after creation with zero sign-up",
    "Private & Safe: Your biodata stays in your browser and is never sold"
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-[#8B4513] mb-8">
          What You Get with Our Biodata Maker
        </h2>
        <p className="text-lg text-gray-700 mb-8">
          Our biodata maker gives you all the basic things needed to create a clean and easy-to-read marriage biodata.
        </p>

        <div className="grid md:grid-cols-2 gap-4">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50 transition-colors">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
              <span className="text-gray-700">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
