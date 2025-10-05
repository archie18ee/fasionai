/* import React, { useState, useEffect, useCallback } from "react"

// --- Custom Icon Components (Replaces lucide-react dependency) ---

const SparklesIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41M16 12l-2.07-2.07L12 8l-1.93 1.93L8 12l1.93 1.93L12 16l2.07-2.07L16 12z"/></svg>
)
const ChevronRightIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
)
const TrendingUpIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
)
const HeartIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
)
const ShoppingBagIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" x2="21" y1="6" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
)
const SearchIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
)
const MenuIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
)
const XIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
)
const UploadIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.75"/><line x1="12" x2="12" y1="18" y2="12"/><line x1="15" x2="12" y1="15" y2="12"/><line x1="9" x2="12" y1="15" y2="12"/></svg>
)

// --- End of Custom Icons ---

const imageMap = [
  "uploaded:image_9f4dc6.png-2bc66273-24c0-444e-b490-1ebff3beedce",
  "uploaded:image_9fc589.png-a6e3323c-a5d3-4a42-aee8-a35c44d4e785",
  "uploaded:image_9fc9cb.png-f9524d9e-4f1b-4b10-b7a3-d98bd4e8d4eb",
  "uploaded:image_ab1c2d.png-7f3d639e-f076-4aea-a1a9-6fe83edc4f60",
]

const modelImages = [
  {
    src: imageMap[0],
    alt: "Bohemian layered jewelry look",
    title: "Boho Soul",
    description: "Layered elegance meets free spirit",
  },
  {
    src: imageMap[1],
    alt: "Golden harmony fashion",
    title: "Golden Harmony",
    description: "Timeless pieces in warm metallics",
  },
  {
    src: imageMap[2],
    alt: "Wanderlust fashion style",
    title: "Wanderlust",
    description: "Adventure-ready bohemian chic",
  },
  {
    src: imageMap[3],
    alt: "Spring essentials look",
    title: "Spring Essentials",
    description: "Fresh takes on classic bohemian style",
  },
]

const trendingItems = [
  {
    src: imageMap[0], // Using uploaded images as product placeholders
    title: "Boho Crop Tops",
    price: "$48.00 USD",
    trend: "+25%",
  },
  {
    src: imageMap[1],
    title: "Layered Gold Sets",
    price: "$125.00 USD",
    trend: "+18%",
  },
  {
    src: imageMap[2],
    title: "Flow Maxi Dresses",
    price: "$89.00 USD",
    trend: "+32%",
  },
  {
    src: imageMap[3],
    title: "Statement Earrings",
    price: "$65.00 USD",
    trend: "+15%",
  },
]

 // --- API Utility Function ---

/**
 * Converts a File object to a base64 data URL.
 * @param {File} file The file to convert.
 * @returns {Promise<string>} The base64 data URL.
 */
/* const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(',')[1]); // Resolve with the base64 part
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
};

/**
 * Calls the Gemini API to analyze an image and return fashion advice.
 * @param {string} base64Image The base64-encoded image data.
 * @returns {Promise<string>} The generated text response.
 */
/*const getFashionAnalysis = async (base64Image) => {
  const userPrompt = "Analyze the fashion style in this image. Provide a detailed, conversational response suitable for a bohemian fashion e-commerce site. Identify the key items, the overall aesthetic (e.g., boho-chic, minimal-boho), suggested color palette, and offer a short, 3-point recommendation for incorporating this look or similar pieces into a new outfit. Do not include any markdown headings or bullet points in the final output text.";

  const apiKey = "";
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

  const payload = {
    contents: [{
      role: "user",
      parts: [
        { text: userPrompt },
        {
          inlineData: {
            mimeType: "image/jpeg", // Assuming common image types, using JPEG as default
            data: base64Image
          }
        }
      ]
    }],
    systemInstruction: {
        parts: [{ text: "You are a professional fashion analyst specializing in bohemian and free-spirited styles. Your tone is warm, enthusiastic, and sophisticated." }]
    },
  };

  let response;
  // Simple retry mechanism with exponential backoff
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) break; // Success, break retry loop

    } catch (error) {
      console.error(`Attempt ${attempt + 1} failed:`, error);
    }
    await new Promise(res => setTimeout(res, 2 ** attempt * 1000)); // Exponential backoff: 1s, 2s, 4s
  }

  if (!response || !response.ok) {
    return "Sorry, the style analysis service is temporarily unavailable. Please try again later.";
  }

  const result = await response.json();
  const text = result.candidates?.[0]?.content?.parts?.[0]?.text;

  return text || "I couldn't generate a clear analysis. Please ensure the image is a high-quality photo of clothing.";
};


// --- Modal Component for Image Analysis ---
const AnalysisModal = ({ isOpen, onClose, onAnalyze, isLoading, analysisResult, imagePreview }) => {
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleAnalyzeClick = () => {
    if (selectedFile) {
      onAnalyze(selectedFile);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-[100] transition-all duration-300 ${
        isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
      } flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm`}
    >
      <div className="card w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-background p-6 shadow-2xl rounded-xl transform transition-transform duration-300 scale-100">
        <div className="flex justify-between items-start border-b pb-4 mb-4">
          <h2 className="text-3xl font-playfair font-bold text-foreground flex items-center">
            AI Style Analysis <SparklesIcon className="ml-2 h-6 w-6 text-primary" />
          </h2>
          <button onClick={onClose} className="btn btn-ghost btn-sm p-2 rounded-full hover:bg-muted" aria-label="Close">
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Upload/Analysis Area */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Image Upload/Preview */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-lg font-semibold text-card-foreground">1. Upload Your Outfit Photo</h3>
            <div className="w-full aspect-[4/5] rounded-lg border-2 border-dashed border-border flex items-center justify-center relative overflow-hidden bg-muted">
              {imagePreview ? (
                <img src={imagePreview} alt="Style to analyze" className="w-full h-full object-cover" />
              ) : (
                <div className="text-center p-8">
                  <UploadIcon className="h-10 w-10 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Drop an image here or click below to select.</p>
                </div>
              )}
            </div>
            
            <input
              id="file-upload"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <label
              htmlFor="file-upload"
              className="btn btn-outline w-full cursor-pointer hover-lift"
            >
              {selectedFile ? `File Selected: ${selectedFile.name}` : 'Select Image'}
            </label>
            <button
              onClick={handleAnalyzeClick}
              disabled={!selectedFile || isLoading}
              className="btn btn-primary w-full hover-lift"
            >
              {isLoading ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyzing Style...
                </span>
              ) : (
                <>
                  Analyze Style <SparklesIcon className="ml-2 h-4 w-4" />
                </>
              )}
            </button>
          </div>

          {/* Analysis Result */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-lg font-semibold text-card-foreground">2. AI's Personalized Report</h3>
            <div className="card bg-secondary/20 p-6 h-full rounded-lg shadow-inner">
              {analysisResult ? (
                <p className="whitespace-pre-wrap text-card-foreground leading-relaxed">{analysisResult}</p>
              ) : isLoading ? (
                <p className="text-muted-foreground italic">AI is processing your image. Hang tight!</p>
              ) : (
                <p className="text-muted-foreground italic">Upload an image and click "Analyze Style" to get your personalized fashion report here.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


function App() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  
  // State for AI Analysis Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  // Carousel auto-play logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % modelImages.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  // Function to handle the image analysis process
  const handleImageAnalyze = useCallback(async (file) => {
    setIsLoading(true);
    setAnalysisResult(null);

    try {
      // 1. Create client-side preview for the modal
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);

      // 2. Convert file to base64
      const base64Data = await fileToBase64(file);

      // 3. Call the Gemini API
      const result = await getFashionAnalysis(base64Data);

      // 4. Update the result state
      setAnalysisResult(result);

    } catch (error) {
      console.error("Analysis failed:", error);
      setAnalysisResult("An unexpected error occurred during analysis. Please check the console.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const openModal = () => {
    setIsModalOpen(true);
    // Reset state when opening the modal
    setImagePreview(null);
    setAnalysisResult(null);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    // Clean up preview URL
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
      setImagePreview(null);
    }
  };


  return (
    <div className="min-h-screen bg-background">
      {/* AI Analysis Modal */}
      <AnalysisModal 
        isOpen={isModalOpen}
        onClose={closeModal}
        onAnalyze={handleImageAnalyze}
        isLoading={isLoading}
        analysisResult={analysisResult}
        imagePreview={imagePreview}
      />

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-playfair font-bold text-foreground">BOHEMIAN</h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button className="text-foreground hover:text-primary transition-colors hover-lift">
                HOME
              </button>
              <button className="text-foreground hover:text-primary transition-colors hover-lift">
                SHOP
              </button>
              <button className="text-foreground hover:text-primary transition-colors hover-lift">
                AI TRENDS
              </button>
              <button className="text-foreground hover:text-primary transition-colors hover-lift">
                ABOUT
              </button>
              <button className="text-foreground hover:text-primary transition-colors hover-lift">
                CONTACT
              </button>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              <button className="btn btn-ghost btn-sm hover-lift" aria-label="Search">
                <SearchIcon className="h-4 w-4" />
              </button>
              <button className="btn btn-ghost btn-sm hover-lift" aria-label="Wishlist">
                <HeartIcon className="h-4 w-4" />
              </button>
              <button className="btn btn-ghost btn-sm hover-lift" aria-label="Shopping Bag">
                <ShoppingBagIcon className="h-4 w-4" />
              </button>
            </div>

            {/* Mobile menu button */}
            <button className="btn btn-ghost btn-sm md:hidden hover-lift" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle Menu">
              {isMenuOpen ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-background border-t border-border">
            <div className="px-4 py-4 space-y-4">
              <button className="block text-foreground hover:text-primary transition-colors text-left w-full">
                HOME
              </button>
              <button className="block text-foreground hover:text-primary transition-colors text-left w-full">
                SHOP
              </button>
              <button className="block text-foreground hover:text-primary transition-colors text-left w-full">
                AI TRENDS
              </button>
              <button className="block text-foreground hover:text-primary transition-colors text-left w-full">
                ABOUT
              </button>
              <button className="block text-foreground hover:text-primary transition-colors text-left w-full">
                CONTACT
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-64px)] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/30 to-accent/20" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <div className="mb-6">
                <p className="text-muted-foreground mb-2 tracking-wider text-sm uppercase">
                  AI-Powered Fashion Discovery
                </p>
                <h2 className="text-5xl lg:text-7xl font-playfair font-bold text-foreground mb-6 leading-tight">
                  SPRING
                  <br />
                  ESSENTIALS
                </h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto lg:mx-0">
                  Discover your perfect style with our AI-powered fashion analysis. From trend forecasting to
                  personalized recommendations.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button onClick={openModal} className="btn btn-primary btn-lg px-8 hover-lift">
                  ANALYZE MY STYLE
                  <SparklesIcon className="ml-2 h-4 w-4" />
                </button>
                <button className="btn btn-outline btn-lg px-8 hover-lift">
                  VIEW TRENDS
                  <TrendingUpIcon className="ml-2 h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right Content - Vertical Carousel */}
            <div className="relative h-[600px] lg:h-[700px] w-full max-w-md lg:max-w-none mx-auto">
              <div className="absolute inset-0 rounded-2xl overflow-hidden card shadow-xl">
                {modelImages.map((image, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                      index === currentImageIndex ? "opacity-100 scale-100" : "opacity-0 scale-105"
                    }`}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover rounded-2xl"
                      // Fallback for image loading error
                      onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/700x500/A0522D/ffffff?text=Image+Load+Error"; }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-2xl" />
                    <div className="absolute bottom-8 left-8 text-white">
                      <h3 className="text-2xl font-playfair font-bold mb-2">{image.title}</h3>
                      <p className="text-white/90">{image.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Carousel Indicators */}
              <div className="absolute bottom-6 right-6 flex flex-col space-y-2 z-20">
                {modelImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2 h-8 rounded-full transition-all duration-300 ${
                      index === currentImageIndex ? "bg-primary h-12" : "bg-white/50 h-8"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-20 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="w-16 h-px bg-accent mx-auto mb-6" />
            <h2 className="text-4xl font-playfair font-bold text-card-foreground mb-6">Welcome to Bohemian Bloom!</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Welcome to our AI-powered fashion sanctuary, where style meets technology. Discover a world of curated
              elegance and personalized recommendations that celebrate your unique bohemian spirit.
            </p>
          </div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {modelImages.slice(0, 3).map((item, index) => (
              <div key={index} className="card group overflow-hidden hover-lift cursor-pointer">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x300/A0522D/ffffff?text=Collection+Error"; }}
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-playfair font-bold text-card-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Trends Section */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-muted-foreground mb-4 tracking-wider text-sm">AI-Powered Insights</p>
            <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-foreground mb-8">TRENDING NOW</h2>
            <button className="btn btn-primary btn-lg hover-lift">
              VIEW ALL TRENDS
              <ChevronRightIcon className="ml-2 h-4 w-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingItems.map((item, index) => (
              <div key={index} className="card group overflow-hidden hover-lift cursor-pointer">
                <div className="aspect-square overflow-hidden relative">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/300x300/8B4513/ffffff?text=Product+Error"; }}
                  />
                  <span className="badge absolute top-3 right-3 bg-accent text-accent-foreground p-2 rounded-lg font-semibold text-xs">{item.trend}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-card-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm mb-3">{item.price}</p>
                  <button className="btn btn-outline btn-sm w-full hover-lift">ADD TO CART</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-playfair font-bold mb-6">Ready to Discover Your Style?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Let our AI analyze your fashion preferences and discover trends tailored just for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={openModal} className="btn btn-secondary btn-lg px-8 hover-lift">
              START AI ANALYSIS
              <SparklesIcon className="ml-2 h-4 w-4" />
            </button>
            <button className="btn btn-outline btn-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/20 hover:text-primary-foreground hover-lift">
              EXPLORE COLLECTIONS
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-playfair font-bold text-card-foreground mb-4">BOHEMIAN</h3>
              <p className="text-muted-foreground text-sm">
                AI-powered fashion discovery for the modern bohemian spirit.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-card-foreground mb-4">Shop</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <button className="hover:text-primary transition-colors block w-full text-left">
                    New Arrivals
                  </button>
                </li>
                <li>
                  <button className="hover:text-primary transition-colors block w-full text-left">
                    Best Sellers
                  </button>
                </li>
                <li>
                  <button className="hover:text-primary transition-colors block w-full text-left">
                    Collections
                  </button>
                </li>
                <li>
                  <button className="hover:text-primary transition-colors block w-full text-left">
                    Sale
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-card-foreground mb-4">AI Tools</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <button className="hover:text-primary transition-colors block w-full text-left">
                    Style Analysis
                  </button>
                </li>
                <li>
                  <button className="hover:text-primary transition-colors block w-full text-left">
                    Trend Forecasting
                  </button>
                </li>
                <li>
                  <button className="hover:text-primary transition-colors block w-full text-left">
                    Color Matching
                  </button>
                </li>
                <li>
                  <button className="hover:text-primary transition-colors block w-full text-left">
                    Outfit Builder
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-card-foreground mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <button className="hover:text-primary transition-colors block w-full text-left">
                    Contact Us
                  </button>
                </li>
                <li>
                  <button className="hover:text-primary transition-colors block w-full text-left">
                    Size Guide
                  </button>
                </li>
                <li>
                  <button className="hover:text-primary transition-colors block w-full text-left">
                    Returns
                  </button>
                </li>
                <li>
                  <button className="hover:text-primary transition-colors block w-full text-left">
                    FAQ
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Bohemian Fashion AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
