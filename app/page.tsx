'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Heart,
  Activity,
  Puzzle,
  MessageCircle,
  Shield,
  ArrowRight,
  Play,
  Volume2,
  VolumeX,
  Sparkles,
  Sun,
  Moon as MoonIcon,
  Clock,
  TrendingDown,
  Award,
  ChevronDown,
  Quote,
  Leaf,
  Wind,
  Phone,
  Circle,
  Waves,
} from 'lucide-react';
import { Button } from '@/components/ui';
import { cn } from '@/lib/utils/cn';

// Scroll animation hook with better performance
function useScrollAnimation(threshold = 0.1) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold, rootMargin: '50px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

// Animated section wrapper with more effects
function AnimatedSection({
  children,
  className,
  delay = 0,
  direction = 'up',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'fade';
}) {
  const { ref, isVisible } = useScrollAnimation();

  const directionClasses = {
    up: isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12',
    left: isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12',
    right: isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12',
    fade: isVisible ? 'opacity-100' : 'opacity-0',
  };

  return (
    <div
      ref={ref}
      className={cn(
        'transition-all duration-1000 ease-out',
        directionClasses[direction],
        className
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// Morphing blob background - more visible
function MorphingBlob({ className, delay = 0, blur = 'blur-3xl' }: { className?: string; delay?: number; blur?: string }) {
  return (
    <div
      className={cn(
        'absolute rounded-full animate-morph',
        blur,
        className
      )}
      style={{ animationDelay: `${delay}s` }}
    />
  );
}

// Advanced breathing circle with ripple effect - MORE VISIBLE
function BreathingCircle() {
  return (
    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none">
      {/* Outer glow - stronger */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-400/40 to-primary-300/20 blur-2xl animate-breathe" />

      {/* Main breathing circles - increased opacity */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-300/60 to-primary-400/30 animate-breathe border border-primary-300/40" />
      <div className="absolute inset-10 rounded-full bg-gradient-to-br from-primary-200/70 to-primary-300/40 animate-breathe border border-primary-200/50" style={{ animationDelay: '0.5s' }} />
      <div className="absolute inset-20 rounded-full bg-gradient-to-br from-primary-100/80 to-primary-200/50 animate-breathe border border-primary-100/60" style={{ animationDelay: '1s' }} />

      {/* Center core - brighter */}
      <div className="absolute inset-32 rounded-full bg-gradient-to-br from-white to-primary-50/90 animate-breathe-fast shadow-xl border border-primary-100/70" style={{ animationDelay: '1.5s' }} />

      {/* Ripple rings - more visible */}
      <div className="absolute inset-0 rounded-full border-2 border-primary-400/50 animate-pulse-ring" />
      <div className="absolute inset-0 rounded-full border-2 border-primary-300/40 animate-pulse-ring" style={{ animationDelay: '0.5s' }} />
      <div className="absolute inset-0 rounded-full border border-primary-500/30 animate-pulse-ring" style={{ animationDelay: '1s' }} />
    </div>
  );
}

// Floating elements with parallax - MORE VISIBLE (no staggered delays on initial load)
function FloatingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating leaves - increased opacity & size */}
      <Leaf className="absolute left-[5%] top-[15%] w-12 h-12 text-primary-400/70 animate-float drop-shadow-md" />
      <Leaf className="absolute left-[12%] top-[55%] w-8 h-8 text-primary-500/60 animate-float-slow drop-shadow-sm" />
      <Leaf className="absolute left-[25%] top-[75%] w-10 h-10 text-primary-400/50 animate-float drop-shadow-sm" />
      <Leaf className="absolute right-[35%] top-[80%] w-6 h-6 text-primary-500/55 animate-float-slow" />

      {/* Wind symbols - stronger */}
      <Wind className="absolute left-[8%] top-[35%] w-16 h-16 text-primary-400/50 animate-wave drop-shadow-md" />
      <Waves className="absolute left-[18%] top-[85%] w-12 h-12 text-primary-500/45 animate-wave" />

      {/* Decorative circles - more visible */}
      <Circle className="absolute right-[15%] top-[20%] w-5 h-5 text-primary-500/60 animate-bounce-gentle fill-primary-200/30" />
      <Circle className="absolute right-[25%] top-[70%] w-4 h-4 text-primary-400/50 animate-bounce-gentle fill-primary-100/20" />
      <Circle className="absolute left-[30%] top-[25%] w-3 h-3 text-primary-600/45 animate-bounce-gentle fill-primary-200/25" />
      <Circle className="absolute left-[45%] top-[45%] w-4 h-4 text-primary-400/40 animate-bounce-gentle" />

      {/* Sparkle effects - brighter */}
      <Sparkles className="absolute right-[30%] top-[15%] w-8 h-8 text-amber-400/70 animate-pulse-soft drop-shadow-md" />
      <Sparkles className="absolute left-[40%] top-[60%] w-6 h-6 text-amber-500/60 animate-pulse-soft" />
      <Sparkles className="absolute right-[45%] top-[40%] w-5 h-5 text-amber-400/50 animate-pulse-soft" />

      {/* Additional decorative elements */}
      <Heart className="absolute left-[20%] top-[30%] w-5 h-5 text-primary-400/45 animate-bounce-gentle" />
      <Heart className="absolute right-[22%] top-[55%] w-4 h-4 text-primary-500/40 animate-float-slow" />
    </div>
  );
}

// Gradient mesh background - MORE VISIBLE
function GradientMesh() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Animated gradient blobs - increased opacity */}
      <MorphingBlob
        className="w-[800px] h-[800px] -top-40 -right-40 bg-gradient-to-br from-primary-300/70 to-primary-400/50"
        delay={0}
        blur="blur-2xl"
      />
      <MorphingBlob
        className="w-[600px] h-[600px] top-1/2 -left-40 bg-gradient-to-tr from-primary-200/60 to-primary-300/40"
        delay={2}
        blur="blur-2xl"
      />
      <MorphingBlob
        className="w-[500px] h-[500px] -bottom-20 right-1/4 bg-gradient-to-tl from-accent-blue-200/50 to-primary-200/40"
        delay={4}
        blur="blur-2xl"
      />
      {/* Additional visible blob */}
      <MorphingBlob
        className="w-[400px] h-[400px] top-1/3 left-1/3 bg-gradient-to-br from-primary-200/45 to-primary-100/30"
        delay={6}
        blur="blur-xl"
      />

      {/* More visible grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(28, 60, 53, 0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(28, 60, 53, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />
    </div>
  );
}

// Particle field effect - MORE VISIBLE (SSR-safe, no delays for smooth initial load)
function ParticleField() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Row 1 */}
      <div className="absolute left-[5%] top-[10%] w-3 h-3 bg-primary-400/50 rounded-full animate-float-slow shadow-[0_0_12px_rgba(62,191,165,0.4)]" />
      <div className="absolute left-[15%] top-[25%] w-2 h-2 bg-primary-400/45 rounded-full animate-float-slow shadow-[0_0_8px_rgba(62,191,165,0.35)]" />
      <div className="absolute left-[25%] top-[15%] w-4 h-4 bg-primary-400/55 rounded-full animate-float-slow shadow-[0_0_16px_rgba(62,191,165,0.45)]" />
      <div className="absolute left-[35%] top-[45%] w-2 h-2 bg-primary-400/40 rounded-full animate-float-slow shadow-[0_0_8px_rgba(62,191,165,0.3)]" />
      <div className="absolute left-[45%] top-[30%] w-3 h-3 bg-primary-400/50 rounded-full animate-float-slow shadow-[0_0_12px_rgba(62,191,165,0.4)]" />

      {/* Row 2 */}
      <div className="absolute left-[55%] top-[20%] w-2 h-2 bg-primary-400/45 rounded-full animate-float-slow shadow-[0_0_8px_rgba(62,191,165,0.35)]" />
      <div className="absolute left-[65%] top-[55%] w-4 h-4 bg-primary-400/55 rounded-full animate-float-slow shadow-[0_0_16px_rgba(62,191,165,0.45)]" />
      <div className="absolute left-[75%] top-[40%] w-3 h-3 bg-primary-400/50 rounded-full animate-float-slow shadow-[0_0_12px_rgba(62,191,165,0.4)]" />
      <div className="absolute left-[85%] top-[25%] w-2 h-2 bg-primary-400/45 rounded-full animate-float-slow shadow-[0_0_8px_rgba(62,191,165,0.35)]" />
      <div className="absolute left-[95%] top-[60%] w-3 h-3 bg-primary-400/50 rounded-full animate-float-slow shadow-[0_0_12px_rgba(62,191,165,0.4)]" />

      {/* Row 3 */}
      <div className="absolute left-[10%] top-[70%] w-4 h-4 bg-primary-400/55 rounded-full animate-float-slow shadow-[0_0_16px_rgba(62,191,165,0.45)]" />
      <div className="absolute left-[30%] top-[80%] w-2 h-2 bg-primary-400/40 rounded-full animate-float-slow shadow-[0_0_8px_rgba(62,191,165,0.3)]" />
      <div className="absolute left-[50%] top-[75%] w-3 h-3 bg-primary-400/50 rounded-full animate-float-slow shadow-[0_0_12px_rgba(62,191,165,0.4)]" />
      <div className="absolute left-[70%] top-[85%] w-4 h-4 bg-primary-400/55 rounded-full animate-float-slow shadow-[0_0_16px_rgba(62,191,165,0.45)]" />
      <div className="absolute left-[90%] top-[70%] w-2 h-2 bg-primary-400/45 rounded-full animate-float-slow shadow-[0_0_8px_rgba(62,191,165,0.35)]" />

      {/* Extra scattered */}
      <div className="absolute left-[20%] top-[50%] w-3 h-3 bg-primary-400/50 rounded-full animate-float-slow shadow-[0_0_12px_rgba(62,191,165,0.4)]" />
      <div className="absolute left-[40%] top-[65%] w-2 h-2 bg-primary-400/45 rounded-full animate-float-slow shadow-[0_0_8px_rgba(62,191,165,0.35)]" />
      <div className="absolute left-[60%] top-[45%] w-4 h-4 bg-primary-400/55 rounded-full animate-float-slow shadow-[0_0_16px_rgba(62,191,165,0.45)]" />
      <div className="absolute left-[80%] top-[55%] w-3 h-3 bg-primary-400/50 rounded-full animate-float-slow shadow-[0_0_12px_rgba(62,191,165,0.4)]" />
      <div className="absolute left-[8%] top-[35%] w-2 h-2 bg-primary-400/45 rounded-full animate-float-slow shadow-[0_0_8px_rgba(62,191,165,0.35)]" />
    </div>
  );
}

export default function HomePage() {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [audioRef, setAudioRef] = useState<HTMLAudioElement | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Track mouse for subtle parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Audio handling
  useEffect(() => {
    const audio = new Audio('/sounds/ambient-nature.mp3');
    audio.loop = true;
    audio.volume = 0.3;
    setAudioRef(audio);

    return () => {
      audio.pause();
    };
  }, []);

  const toggleSound = () => {
    if (audioRef) {
      if (soundEnabled) {
        audioRef.pause();
      } else {
        audioRef.play().catch(() => {});
      }
      setSoundEnabled(!soundEnabled);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 via-white to-primary-50/50 overflow-hidden">
      {/* Sound Toggle */}
      <button
        onClick={toggleSound}
        className="fixed bottom-6 right-6 z-50 p-4 bg-white/90 backdrop-blur-md rounded-full shadow-medium hover:shadow-strong transition-all duration-300 group hover:scale-110"
        aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
      >
        {soundEnabled ? (
          <Volume2 className="w-5 h-5 text-primary-600" />
        ) : (
          <VolumeX className="w-5 h-5 text-gray-400 group-hover:text-primary-500 transition-colors" />
        )}
      </button>

      {/* ==================== HERO SECTION ==================== */}
      <section className="relative min-h-screen flex items-center">
        <GradientMesh />
        <FloatingElements />
        <ParticleField />

        {/* Breathing circle with parallax */}
        <div
          className="transition-transform duration-300 ease-out"
          style={{ transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)` }}
        >
          <BreathingCircle />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl animate-fade-in">
            {/* Animated tagline */}
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/80 backdrop-blur-sm rounded-full text-primary-700 text-sm font-medium mb-8 shadow-soft border border-primary-100/50">
              <Sparkles className="w-4 h-4 animate-pulse-soft" />
              <span>An toàn. Nhẹ nhàng. Đồng hành.</span>
            </div>

            {/* Main Heading with gradient */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="block text-moss-800">
                Một nơi để bình tĩnh lại,
              </span>
              <span className="block bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-x">
                hiểu mình hơn,
              </span>
              <span className="block text-moss-800">
                và nhẹ nhàng đi tiếp.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-10">
              Ứng dụng giúp bạn giảm căng thẳng qua các nhiệm vụ gamified,
              đánh giá khoa học và người bạn đồng hành AI – nhẹ nhàng, an toàn, tôn trọng.
            </p>

            {/* CTAs with glow effect */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/assessment/quick-stress">
                <Button size="lg" className="w-full sm:w-auto group relative overflow-hidden">
                  <span className="relative z-10 flex items-center">
                    Bắt đầu hành trình của bạn
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Button>
              </Link>
              <Link href="/missions">
                <Button variant="outline" size="lg" className="w-full sm:w-auto group hover:bg-primary-50 transition-colors">
                  <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  Xem nhiệm vụ mẫu
                </Button>
              </Link>
            </div>

            {/* Trust indicators with icons */}
            <div className="flex flex-wrap items-center gap-6 mt-12">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full">
                <Shield className="w-4 h-4 text-primary-500" />
                <span className="text-sm text-gray-600">Bảo mật tuyệt đối</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full">
                <Heart className="w-4 h-4 text-primary-500" />
                <span className="text-sm text-gray-600">Miễn phí hoàn toàn</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span className="text-sm text-gray-600">Không cần đăng ký</span>
              </div>
            </div>
          </div>
        </div>

        {/* Animated scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-gentle">
          <span className="text-xs text-gray-400">Cuộn xuống</span>
          <ChevronDown className="w-5 h-5 text-primary-400" />
        </div>
      </section>

      {/* ==================== VALUE SECTION ==================== */}
      <section className="py-24 sm:py-32 bg-white relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(28, 60, 53) 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-20">
            <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 text-sm font-medium rounded-full mb-4">
              Tại sao chọn chúng tôi
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-moss-800 mb-6">
              Ba trụ cột cho sự bình yên
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Chúng tôi tin rằng mỗi người đều xứng đáng có một ngày nhẹ nhàng hơn
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {/* Pillar 1 */}
            <AnimatedSection delay={100} direction="up">
              <div className="group relative p-8 lg:p-10 rounded-3xl bg-gradient-to-br from-white to-primary-50/50 border border-primary-100/50 hover:shadow-strong transition-all duration-500 hover:-translate-y-2">
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-3xl bg-primary-400/10 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />

                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    <Activity className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-moss-800 mb-4">
                    Hiểu bản thân qua đánh giá khoa học
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Các bài kiểm tra được thiết kế dựa trên nghiên cứu tâm lý học, giúp bạn nhận biết
                    mức độ căng thẳng và tìm ra điều mình thực sự cần.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Pillar 2 */}
            <AnimatedSection delay={200} direction="up">
              <div className="group relative p-8 lg:p-10 rounded-3xl bg-gradient-to-br from-white to-primary-50/50 border border-primary-100/50 hover:shadow-strong transition-all duration-500 hover:-translate-y-2">
                <div className="absolute inset-0 rounded-3xl bg-primary-400/10 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />

                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    <Puzzle className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-moss-800 mb-4">
                    Giảm căng thẳng bằng nhiệm vụ đơn giản
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Từ bài tập thở 2 phút đến thiền ngắn – mỗi nhiệm vụ được chọn lọc
                    để phù hợp với trạng thái hiện tại của bạn.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Pillar 3 */}
            <AnimatedSection delay={300} direction="up">
              <div className="group relative p-8 lg:p-10 rounded-3xl bg-gradient-to-br from-white to-primary-50/50 border border-primary-100/50 hover:shadow-strong transition-all duration-500 hover:-translate-y-2">
                <div className="absolute inset-0 rounded-3xl bg-primary-400/10 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />

                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    <MessageCircle className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-moss-800 mb-4">
                    Người bạn AI – ấm áp, không phán xét
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Một người bạn luôn sẵn sàng lắng nghe bạn bất cứ lúc nào,
                    không đánh giá, không giục giã – chỉ đơn giản là ở đây.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ==================== EXPERIENCE SECTION ==================== */}
      <section className="py-24 sm:py-32 bg-gradient-to-b from-white via-primary-50/30 to-white relative">
        <MorphingBlob className="w-[500px] h-[500px] top-20 -left-60 bg-primary-200/60" delay={0} blur="blur-2xl" />
        <MorphingBlob className="w-[400px] h-[400px] bottom-20 -right-40 bg-primary-300/50" delay={3} blur="blur-2xl" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-20">
            <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 text-sm font-medium rounded-full mb-4">
              Hành trình của bạn
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-moss-800 mb-6">
              Tưởng tượng một ngày nhẹ đi như thế nào...
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Chỉ với vài phút mỗi ngày, bạn có thể tạo ra sự thay đổi lớn
            </p>
          </AnimatedSection>

          <div className="space-y-8">
            {/* Morning */}
            <AnimatedSection delay={100} direction="left">
              <div className="group flex flex-col lg:flex-row items-center gap-8 p-8 lg:p-10 rounded-3xl bg-white/80 backdrop-blur-sm shadow-soft hover:shadow-strong transition-all duration-500 border border-gray-100">
                <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <Sun className="w-10 h-10 text-white" />
                </div>
                <div className="flex-1 text-center lg:text-left">
                  <span className="inline-block px-3 py-1 bg-amber-100 text-amber-700 text-xs font-medium rounded-full mb-2">Buổi sáng</span>
                  <h3 className="font-heading text-2xl font-bold text-moss-800 mb-3">
                    Kiểm tra mức căng thẳng trong 2 phút
                  </h3>
                  <p className="text-gray-600 text-lg">
                    Bắt đầu ngày mới bằng một bài đánh giá nhanh, để hiểu cơ thể và tâm trí đang ở đâu.
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <div className="w-56 h-32 rounded-2xl bg-gradient-to-br from-primary-100 to-primary-50 flex items-center justify-center shadow-inner border border-primary-100">
                    <div className="text-center">
                      <div className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">5/10</div>
                      <div className="text-sm text-primary-600 mt-1">Mức căng thẳng</div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Midday */}
            <AnimatedSection delay={200} direction="right">
              <div className="group flex flex-col lg:flex-row items-center gap-8 p-8 lg:p-10 rounded-3xl bg-white/80 backdrop-blur-sm shadow-soft hover:shadow-strong transition-all duration-500 border border-gray-100">
                <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <Clock className="w-10 h-10 text-white" />
                </div>
                <div className="flex-1 text-center lg:text-left">
                  <span className="inline-block px-3 py-1 bg-sky-100 text-sky-700 text-xs font-medium rounded-full mb-2">Giữa ngày</span>
                  <h3 className="font-heading text-2xl font-bold text-moss-800 mb-3">
                    Nhận gợi ý nhiệm vụ phù hợp nhất
                  </h3>
                  <p className="text-gray-600 text-lg">
                    Ứng dụng đề xuất các nhiệm vụ dựa trên trạng thái của bạn – thở sâu, đi bộ ngắn, hoặc viết nhật ký.
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <div className="w-56 rounded-2xl bg-gradient-to-br from-primary-100 to-primary-50 p-4 shadow-inner border border-primary-100">
                    <div className="text-xs text-primary-600 font-medium mb-2">Gợi ý cho bạn</div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 p-2 bg-white rounded-lg text-sm text-moss-700">
                        <Wind className="w-4 h-4 text-primary-500" /> Thở 4-7-8
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-white rounded-lg text-sm text-moss-700">
                        <Activity className="w-4 h-4 text-primary-500" /> Body Scan ngắn
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Evening */}
            <AnimatedSection delay={300} direction="left">
              <div className="group flex flex-col lg:flex-row items-center gap-8 p-8 lg:p-10 rounded-3xl bg-white/80 backdrop-blur-sm shadow-soft hover:shadow-strong transition-all duration-500 border border-gray-100">
                <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <MoonIcon className="w-10 h-10 text-white" />
                </div>
                <div className="flex-1 text-center lg:text-left">
                  <span className="inline-block px-3 py-1 bg-violet-100 text-violet-700 text-xs font-medium rounded-full mb-2">Buổi tối</span>
                  <h3 className="font-heading text-2xl font-bold text-moss-800 mb-3">
                    Nhận phản hồi tích cực về tiến bộ
                  </h3>
                  <p className="text-gray-600 text-lg">
                    Kết thúc ngày với cảm giác hoàn thành – streak được duy trì, huy hiệu mới đạt được.
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <div className="w-56 h-32 rounded-2xl bg-gradient-to-br from-primary-100 to-primary-50 flex items-center justify-center gap-4 shadow-inner border border-primary-100">
                    <Award className="w-12 h-12 text-amber-500 animate-bounce-gentle" />
                    <div>
                      <div className="text-3xl font-bold text-primary-600">3 ngày</div>
                      <div className="text-sm text-primary-500">Streak liên tiếp</div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ==================== SAFETY SECTION ==================== */}
      <section className="py-20 bg-gradient-to-br from-moss-800 via-moss-900 to-moss-800 relative overflow-hidden">
        {/* Background effects - MORE VISIBLE */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-400 rounded-full blur-2xl animate-breathe" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary-300 rounded-full blur-2xl animate-breathe" style={{ animationDelay: '3s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-500 rounded-full blur-3xl animate-pulse-soft" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary-400/20 mb-8">
                <Shield className="w-10 h-10 text-primary-300" />
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-6">
                Không phải bác sĩ. Không thay thế con người. Luôn an toàn.
              </h2>
              <p className="text-primary-200/90 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
                Ứng dụng này không chẩn đoán bệnh và không thay thế tư vấn của chuyên gia y tế.
                Nếu bạn đang trong tình trạng khẩn cấp hoặc cần hỗ trợ ngay, xin hãy liên hệ:
              </p>
              <a
                href="tel:1800599920"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full text-white font-medium transition-all duration-300 hover:scale-105 border border-white/20"
              >
                <Phone className="w-5 h-5" />
                <span className="text-lg">1800 599 920</span>
                <span className="text-primary-200">(Miễn phí, 24/7)</span>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ==================== FEATURE SHOWCASE ==================== */}
      <section className="py-24 sm:py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(28, 60, 53) 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-20">
            <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 text-sm font-medium rounded-full mb-4">
              Trải nghiệm ứng dụng
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-moss-800 mb-6">
              Giao diện thân thiện, trải nghiệm nhẹ nhàng
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Mọi thứ được thiết kế để bạn cảm thấy thoải mái và dễ sử dụng
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Chat Preview */}
            <AnimatedSection delay={100}>
              <div className="group">
                <div className="rounded-3xl bg-gradient-to-br from-white to-primary-50/50 border border-primary-100/50 p-6 shadow-soft group-hover:shadow-strong transition-all duration-500 group-hover:-translate-y-2">
                  <div className="h-72 rounded-2xl bg-white border border-gray-100 p-4 overflow-hidden shadow-inner">
                    <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow">
                        <Heart className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <span className="font-semibold text-moss-800 text-sm block">Người bạn đồng hành</span>
                        <span className="text-xs text-primary-500">Đang hoạt động</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%] text-sm text-gray-700">
                        Chào bạn, hôm nay bạn cảm thấy thế nào?
                      </div>
                      <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl rounded-tr-sm px-4 py-3 max-w-[85%] ml-auto text-sm text-white shadow">
                        Mình hơi căng thẳng...
                      </div>
                      <div className="bg-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%] text-sm text-gray-700">
                        Mình hiểu. Muốn thử một bài tập thở nhẹ không?
                      </div>
                    </div>
                  </div>
                </div>
                <h3 className="font-heading text-xl font-semibold text-moss-800 mt-6 text-center">
                  Trò chuyện ấm áp
                </h3>
                <p className="text-gray-500 text-center mt-2">AI luôn lắng nghe, không phán xét</p>
              </div>
            </AnimatedSection>

            {/* Mission Preview */}
            <AnimatedSection delay={200}>
              <div className="group">
                <div className="rounded-3xl bg-gradient-to-br from-white to-primary-50/50 border border-primary-100/50 p-6 shadow-soft group-hover:shadow-strong transition-all duration-500 group-hover:-translate-y-2">
                  <div className="h-72 rounded-2xl bg-white border border-gray-100 p-4 flex flex-col items-center justify-center shadow-inner">
                    <div className="w-28 h-28 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center mb-4 animate-breathe">
                      <div className="text-4xl font-bold text-primary-600">2:34</div>
                    </div>
                    <div className="text-sm text-gray-500 mb-6">Thời gian còn lại</div>
                    <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden mb-4">
                      <div className="h-full bg-gradient-to-r from-primary-400 to-primary-500 rounded-full transition-all duration-1000" style={{ width: '60%' }} />
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-moss-800">Thở 4-7-8</div>
                      <div className="text-sm text-gray-500 mt-1">Hít vào... giữ... thở ra...</div>
                    </div>
                  </div>
                </div>
                <h3 className="font-heading text-xl font-semibold text-moss-800 mt-6 text-center">
                  Nhiệm vụ có hướng dẫn
                </h3>
                <p className="text-gray-500 text-center mt-2">Từng bước đơn giản, dễ thực hiện</p>
              </div>
            </AnimatedSection>

            {/* Dashboard Preview */}
            <AnimatedSection delay={300}>
              <div className="group">
                <div className="rounded-3xl bg-gradient-to-br from-white to-primary-50/50 border border-primary-100/50 p-6 shadow-soft group-hover:shadow-strong transition-all duration-500 group-hover:-translate-y-2">
                  <div className="h-72 rounded-2xl bg-white border border-gray-100 p-4 shadow-inner">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-semibold text-moss-800 text-sm">Mức căng thẳng</span>
                      <span className="text-sm text-primary-600 flex items-center gap-1 font-medium">
                        <TrendingDown className="w-4 h-4" />
                        -15%
                      </span>
                    </div>
                    <div className="h-36 flex items-end gap-2">
                      {[60, 55, 48, 45, 40, 35, 30].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-gradient-to-t from-primary-500 to-primary-300 rounded-t-lg transition-all duration-500 hover:from-primary-600 hover:to-primary-400"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                    <div className="flex justify-between mt-3 text-xs text-gray-400">
                      <span>T2</span>
                      <span>T3</span>
                      <span>T4</span>
                      <span>T5</span>
                      <span>T6</span>
                      <span>T7</span>
                      <span>CN</span>
                    </div>
                  </div>
                </div>
                <h3 className="font-heading text-xl font-semibold text-moss-800 mt-6 text-center">
                  Theo dõi tiến bộ
                </h3>
                <p className="text-gray-500 text-center mt-2">Biểu đồ trực quan, dễ hiểu</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ==================== SOCIAL PROOF ==================== */}
      <section className="py-24 sm:py-32 bg-gradient-to-b from-primary-50/50 to-white relative overflow-hidden">
        <MorphingBlob className="w-[400px] h-[400px] top-0 left-1/4 bg-primary-200/50" delay={1} blur="blur-2xl" />
        <MorphingBlob className="w-[300px] h-[300px] bottom-10 right-1/5 bg-primary-300/40" delay={4} blur="blur-2xl" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 text-sm font-medium rounded-full mb-4">
              Cộng đồng
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-moss-800 mb-4">
              Những chia sẻ từ người dùng
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: 'Mình thấy trái tim chậm lại mỗi khi mở app. Cảm giác như có một khoảng không gian an toàn để thở.',
                name: 'Minh Anh',
                role: 'Nhân viên văn phòng',
                avatar: 'M',
              },
              {
                quote: 'Không bị đánh giá. Không bị giục. Đó là điều mình thích nhất. Mọi thứ diễn ra theo nhịp của mình.',
                name: 'Hoàng Long',
                role: 'Sinh viên năm cuối',
                avatar: 'H',
              },
              {
                quote: 'Tôi bắt đầu hiểu cơ thể mình hơn sau 2 tuần sử dụng. Những bài tập thở thực sự có hiệu quả.',
                name: 'Thu Hà',
                role: 'Giáo viên mầm non',
                avatar: 'T',
              },
            ].map((testimonial, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="group p-8 rounded-3xl bg-white shadow-soft hover:shadow-strong transition-all duration-500 h-full border border-gray-100 hover:-translate-y-2">
                  <Quote className="w-10 h-10 text-primary-200 mb-4" />
                  <p className="text-gray-700 leading-relaxed mb-6 text-lg italic">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold text-lg shadow">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="font-semibold text-moss-800">{testimonial.name}</div>
                      <div className="text-sm text-gray-500">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FINAL CTA ==================== */}
      <section className="py-24 sm:py-32 relative overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-100 via-primary-50 to-white" />
        <MorphingBlob className="w-[600px] h-[600px] top-0 left-0 bg-primary-300/60" delay={0} blur="blur-2xl" />
        <MorphingBlob className="w-[500px] h-[500px] bottom-0 right-0 bg-primary-400/50" delay={2} blur="blur-2xl" />
        <MorphingBlob className="w-[350px] h-[350px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary-200/45" delay={4} blur="blur-xl" />
        <ParticleField />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <Leaf className="w-16 h-16 text-primary-400 mx-auto mb-8 animate-float" />
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-moss-800 mb-8">
              Bạn xứng đáng có một ngày{' '}
              <span className="bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
                nhẹ nhàng hơn
              </span>
            </h2>
            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              Hành trình bắt đầu bằng một hơi thở. Bạn không cần phải hoàn hảo,
              chỉ cần bắt đầu.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/assessment/quick-stress">
                <Button size="lg" className="w-full sm:w-auto text-lg px-10 py-6 animate-glow-pulse hover:scale-105 transition-transform">
                  <Sparkles className="w-6 h-6 mr-2" />
                  Bắt đầu ngay – miễn phí
                </Button>
              </Link>
              <Link href="/missions">
                <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-10 py-6 hover:bg-white/80 transition-colors">
                  Khám phá thêm
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="py-16 bg-moss-800 text-white/80 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '30px 30px',
          }} />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
                <Leaf className="w-6 h-6 text-primary-300" />
              </div>
              <span className="font-heading text-xl font-semibold text-white">Stress App</span>
            </div>
            <p className="text-sm text-center md:text-left text-white/60 max-w-md">
              Ứng dụng này không chẩn đoán bệnh và không thay thế tư vấn của chuyên gia y tế.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">Về chúng tôi</a>
              <a href="#" className="hover:text-white transition-colors">Chính sách</a>
              <a href="#" className="hover:text-white transition-colors">Liên hệ</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
