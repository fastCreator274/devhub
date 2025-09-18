// src/components/Services.jsx
import { Lightbulb, Database, Smartphone, Palette } from "lucide-react";

const services = [
  {
    icon: <Lightbulb className="w-8 h-8" />,
    title: "Innovative Ideas",
    description:
      "Separated they live in Bookmarksgrove right at the coast of the Semantics",
    color: "bg-blue-500",
  },
  {
    icon: <Database className="w-8 h-8" />,
    title: "Software",
    description:
      "Separated they live in Bookmarksgrove right at the coast of the Semantics",
    color: "bg-red-500",
  },
  {
    icon: <Smartphone className="w-8 h-8" />,
    title: "Application",
    description:
      "Separated they live in Bookmarksgrove right at the coast of the Semantics",
    color: "bg-yellow-500",
  },
  {
    icon: <Palette className="w-8 h-8" />,
    title: "Graphic Design",
    description:
      "Separated they live in Bookmarksgrove right at the coast of the Semantics",
    color: "bg-purple-500",
  },
];

const Services = () => {
  return (
    <section id="services" className="px-6 py-12 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-10">Services</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition border-b-4 border-gray-200"
          >
            {/* Pentagon Shape */}
            <div
              className={`w-16 h-16 mx-auto mb-4 flex items-center justify-center text-white ${service.color}
              [clip-path:polygon(50%_0%,100%_38%,82%_100%,18%_100%,0%_38%)]`}
            >
              {service.icon}
            </div>
            <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
            <p className="text-gray-600 text-sm">{service.description}</p>
          </div>
        ))}
      </div>
      <div className="w-32 h-32 bg-green-500 
  [clip-path:polygon(25%_0%,75%_0%,100%_50%,75%_100%,25%_100%,0%_50%)]">
</div>

    </section>
  );
};

export default Services;
