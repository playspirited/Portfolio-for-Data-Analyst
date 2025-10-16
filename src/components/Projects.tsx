import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowUpRight } from "lucide-react";

export function Projects() {
  const projects = [
    {
      title: "E-Commerce Revenue Analytics",
      category: "Business Intelligence",
      description: "Comprehensive sales analysis dashboard tracking $2M+ in revenue across multiple channels.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc2MDU4NTEwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      impact: "23% increase in conversion rate"
    },
    {
      title: "Customer Churn Prediction",
      category: "Machine Learning",
      description: "ML model predicting customer churn with 87% accuracy, enabling proactive retention.",
      image: "https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGFuYWx5dGljc3xlbnwxfHx8fDE3NjA1MzM5NjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      impact: "$500K annual savings"
    },
    {
      title: "Marketing ROI Optimization",
      category: "Statistical Analysis",
      description: "Multi-channel campaign analysis optimizing budget allocation across platforms.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxkYXRhJTIwYW5hbHlzaXN8ZW58MHx8fHwxNzYwNTg1NTU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      impact: "40% ROI improvement"
    },
    {
      title: "Supply Chain Analytics",
      category: "Operations",
      description: "Inventory optimization system reducing costs while maintaining service levels.",
      image: "https://images.unsplash.com/photo-1543286386-713bdd548da4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxkYXRhJTIwYW5hbHlzaXN8ZW58MHx8fHwxNzYwNTg1NTU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      impact: "18% cost reduction"
    },
    {
      title: "Sales Forecasting Model",
      category: "Predictive Analytics",
      description: "Time series forecasting model for accurate quarterly sales predictions.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc2MDU4NTEwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      impact: "92% forecast accuracy"
    },
    {
      title: "Customer Segmentation",
      category: "Data Science",
      description: "RFM analysis identifying high-value customer segments for targeted marketing.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8ZGF0YSUyMGFuYWx5c2lzfGVufDB8fHx8MTc2MDU4NTU1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      impact: "35% engagement increase"
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl mb-4 text-gray-900 text-center">Featured Projects</h2>
          <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto">
            A selection of my recent work showcasing data-driven solutions and measurable impact
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden group cursor-pointer hover:shadow-xl transition-all">
              <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                <ImageWithFallback 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider">{project.category}</p>
                <h3 className="text-xl mb-3 text-gray-900 group-hover:text-gray-700 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-green-600">{project.impact}</span>
                  <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-gray-900 transition-colors" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
