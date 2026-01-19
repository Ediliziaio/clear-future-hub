const LuminescentBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Large bordeaux orb - top left */}
      <div 
        className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px] animate-orb-1"
      />
      
      {/* Large teal orb - bottom right */}
      <div 
        className="absolute -bottom-48 -right-48 w-[700px] h-[700px] rounded-full bg-secondary/10 blur-[150px] animate-orb-2"
      />
      
      {/* Medium bordeaux orb - center right */}
      <div 
        className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[100px] animate-orb-3"
      />
      
      {/* Medium teal orb - center left */}
      <div 
        className="absolute top-2/3 left-1/4 w-[350px] h-[350px] rounded-full bg-secondary/8 blur-[80px] animate-orb-2"
        style={{ animationDelay: "-10s" }}
      />

      {/* Additional floating orbs for more depth */}
      <div 
        className="absolute top-[15%] right-[15%] w-[250px] h-[250px] rounded-full bg-primary/8 blur-[80px] animate-orb-1"
        style={{ animationDelay: "-5s" }}
      />
      <div 
        className="absolute bottom-[20%] left-[10%] w-[300px] h-[300px] rounded-full bg-secondary/6 blur-[100px] animate-orb-3"
        style={{ animationDelay: "-15s" }}
      />
      <div 
        className="absolute top-[60%] right-[40%] w-[200px] h-[200px] rounded-full bg-primary/4 blur-[60px] animate-orb-2"
        style={{ animationDelay: "-8s" }}
      />

      {/* Luminous mist layer */}
      <div 
        className="absolute top-0 left-0 w-full h-[50%] bg-gradient-to-b from-primary/3 to-transparent blur-[80px] animate-mist"
      />
      <div 
        className="absolute bottom-0 right-0 w-full h-[50%] bg-gradient-to-t from-secondary/3 to-transparent blur-[80px] animate-mist"
        style={{ animationDelay: "-12s" }}
      />

      {/* Small glowing particles */}
      <div 
        className="absolute top-1/4 left-1/3 w-4 h-4 rounded-full bg-primary/40 blur-sm animate-particle"
      />
      <div 
        className="absolute top-1/2 right-1/3 w-3 h-3 rounded-full bg-secondary/50 blur-sm animate-particle"
        style={{ animationDelay: "-1s" }}
      />
      <div 
        className="absolute bottom-1/3 left-1/2 w-5 h-5 rounded-full bg-primary/30 blur-sm animate-particle"
        style={{ animationDelay: "-2s" }}
      />
      <div 
        className="absolute top-3/4 right-1/4 w-3 h-3 rounded-full bg-secondary/40 blur-sm animate-particle"
        style={{ animationDelay: "-3s" }}
      />
      <div 
        className="absolute top-[16%] right-1/2 w-4 h-4 rounded-full bg-primary/25 blur-sm animate-particle"
        style={{ animationDelay: "-0.5s" }}
      />

      {/* Additional particles for richer effect */}
      <div 
        className="absolute top-[10%] left-[20%] w-2 h-2 rounded-full bg-secondary/60 blur-[2px] animate-star"
      />
      <div 
        className="absolute top-[30%] right-[10%] w-2 h-2 rounded-full bg-primary/50 blur-[2px] animate-star"
        style={{ animationDelay: "-1.5s" }}
      />
      <div 
        className="absolute bottom-[25%] left-[35%] w-3 h-3 rounded-full bg-secondary/45 blur-[3px] animate-star"
        style={{ animationDelay: "-2.5s" }}
      />
      <div 
        className="absolute top-[45%] left-[15%] w-2 h-2 rounded-full bg-primary/35 blur-[2px] animate-star"
        style={{ animationDelay: "-3.5s" }}
      />
      <div 
        className="absolute bottom-[40%] right-[25%] w-2 h-2 rounded-full bg-secondary/55 blur-[2px] animate-star"
        style={{ animationDelay: "-0.8s" }}
      />
      <div 
        className="absolute top-[70%] right-[35%] w-3 h-3 rounded-full bg-primary/40 blur-[3px] animate-star"
        style={{ animationDelay: "-4s" }}
      />
      <div 
        className="absolute bottom-[15%] right-[45%] w-2 h-2 rounded-full bg-secondary/50 blur-[2px] animate-star"
        style={{ animationDelay: "-2s" }}
      />
      <div 
        className="absolute top-[85%] left-[45%] w-2 h-2 rounded-full bg-primary/45 blur-[2px] animate-star"
        style={{ animationDelay: "-1.2s" }}
      />

      {/* Animated gradient mesh lines */}
      <div 
        className="absolute top-[30%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent animate-line-sweep"
      />
      <div 
        className="absolute top-[60%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/10 to-transparent animate-line-sweep"
        style={{ animationDelay: "-8s" }}
      />
      <div 
        className="absolute top-[45%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/5 to-transparent animate-line-sweep"
        style={{ animationDelay: "-4s" }}
      />

      {/* Subtle gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-transparent" />
    </div>
  );
};

export default LuminescentBackground;
