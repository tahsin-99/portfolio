import React, { useState } from 'react';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      name: 'AssetVerse - Corporate Asset Management System',
      image: 'https://i.ibb.co.com/N5sDNjY/Asset-Verce.png',
      briefDescription: 'A comprehensive corporate asset management system for tracking and managing company assets.',
      techStack: ['React.js', 'Node.js', 'Stripe Payment', 'Express.js', 'MongoDB', 'JWT Authentication', 'Tailwind CSS'],
      fullDescription: 'AssetVerse is a full-stack web application designed to help corporations efficiently manage their assets. The system provides role-based access control, real-time asset tracking, and comprehensive reporting features.',
      liveLink: 'https://assetverse00.netlify.app/',
      githubLink: 'https://github.com/tahsin-99/AssetVerse-client',
      challenges: [
        'Implementing complex role-based authentication system',
        'Managing real-time data synchronization across multiple users',
        'Integrating Stripe payment gateway for asset purchases and subscriptions',
        'Optimizing database queries for large asset datasets',
        'Creating responsive design for various screen sizes'
      ],
      improvements: [
        'Add mobile application for field asset management',
        'Implement barcode/QR code scanning functionality',
        'Add advanced analytics and reporting dashboard',
        'Integrate with IoT devices for automatic asset tracking'
      ]
    },
    {
      id: 2,
      name: 'PawMart - Pet Adoption & Supply Portal',
      image: 'https://i.ibb.co.com/BV6TStpc/pawmart.png',
      briefDescription: 'A comprehensive platform for pet adoption and pet supply shopping with integrated payment system.',
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Firebase Auth', 'Tailwind CSS'],
      fullDescription: 'PawMart combines pet adoption services with an e-commerce platform for pet supplies. Users can browse adoptable pets, complete adoption processes, and purchase pet supplies all in one platform.',
      liveLink: 'https://whimsical-puffpuff-cbcaaf.netlify.app/',
      githubLink: 'https://github.com/tahsin-99/tsp-ph-pet-client',
      challenges: [
        'Managing complex adoption workflow processes',
        'Handling image uploads and optimization for pet photos',
        'Implementing real-time chat between adopters and shelters',
        'Creating intuitive search and filtering for pet listings'
      ],
      improvements: [
        'Add GPS-based pet location services',
        'Implement AI-powered pet matching algorithm',
        'Add veterinary appointment booking system',
        'Create mobile app for better user experience'
      ]
    },
    {
      id: 3,
      name: 'GameHub - Game Download Website',
      image: 'https://i.ibb.co.com/995sdPNX/gamehub.png',
      briefDescription: 'An interactive game library platform where users can browse games and access detailed information through authentication.',
      techStack: ['React.js', 'Firebase', 'Tailwind CSS', 'DaisyUI', 'Framer Motion', 'React Router'],
      fullDescription: 'GameHub is a comprehensive game download website that provides an interactive game library platform. Users can browse through updated games, explore high-value games, discover top-rated games, and access detailed game information through secure Firebase authentication.',
      liveLink: 'https://game-hub-e1b8b.web.app/',
      githubLink: 'https://github.com/tahsin-99/GameHub',
      challenges: [
        'Implementing secure Firebase authentication system',
        'Managing complex game data and filtering mechanisms',
        'Creating smooth animations with Framer Motion',
        'Optimizing performance for large game catalogs',
        'Integrating toast notifications for better UX'
      ],
      improvements: [
        'Add game download functionality with progress tracking',
        'Implement user reviews and rating system',
        'Add wishlist and favorites features',
        'Create advanced search and filtering options',
        'Add social features for game recommendations'
      ]
    }
  ];

  const openProjectDetails = (project) => {
    setSelectedProject(project);
  };

  const closeProjectDetails = () => {
    setSelectedProject(null);
  };

  return (
    <>
      <section id="projects" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">My Projects</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Here are some of my best projects that showcase my full-stack development skills and experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div 
                key={project.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.name}
                    className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all duration-300"></div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{project.name}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{project.briefDescription}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.slice(0, 3).map((tech, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                        +{project.techStack.length - 3} more
                      </span>
                    )}
                  </div>
                  
                  <button
                    onClick={() => openProjectDetails(project)}
                    className="w-full bg-primary text-white py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors duration-200 font-medium"
                  >
                     Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">{selectedProject.name}</h2>
              <button
                onClick={closeProjectDetails}
                className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
              >
                ×
              </button>
            </div>
            
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.name}
                    className="w-full h-64 object-cover rounded-lg mb-6"
                  />
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">🔗 Project Links</h3>
                      <div className="space-y-2">
                        <a 
                          href={selectedProject.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block bg-primary text-white py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors duration-200 text-center"
                        >
                          🌐 Live Project
                        </a>
                        <a 
                          href={selectedProject.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block bg-gray-800 text-white py-2 px-4 rounded-lg hover:bg-gray-700 transition-colors duration-200 text-center"
                        >
                          📂 GitHub Repository
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">📋 Description</h3>
                    <p className="text-gray-600 leading-relaxed">{selectedProject.fullDescription}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">🛠️ Technology Stack Used</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.techStack.map((tech, index) => (
                        <span 
                          key={index}
                          className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">⚡ Challenges Faced</h3>
                    <ul className="space-y-2">
                      {selectedProject.challenges.map((challenge, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-red-500 mr-2">•</span>
                          <span className="text-gray-600">{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">🚀 Future Improvements</h3>
                    <ul className="space-y-2">
                      {selectedProject.improvements.map((improvement, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-green-500 mr-2">•</span>
                          <span className="text-gray-600">{improvement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Projects;