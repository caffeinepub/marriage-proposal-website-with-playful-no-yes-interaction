import { Heart, Sparkles, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import ConfettiBurst from './ConfettiBurst';
import { HUSBAND_NAME } from '@/config/proposalConfig';

interface YesSuccessViewProps {
  onStartOver: () => void;
}

export default function YesSuccessView({ onStartOver }: YesSuccessViewProps) {
  return (
    <div className="relative">
      <ConfettiBurst />
      <Card className="w-full max-w-4xl shadow-2xl border-2 border-rose-300 dark:border-rose-700 bg-white/95 dark:bg-rose-950/95 backdrop-blur animate-in fade-in zoom-in duration-500">
        <CardContent className="p-8 md:p-12 lg:p-16">
          <div className="space-y-8 text-center">
            {/* Celebration Icons */}
            <div className="flex justify-center gap-4">
              <Heart className="h-16 w-16 md:h-20 md:h-20 text-rose-500 fill-rose-500 animate-bounce" />
              <Sparkles className="h-16 w-16 md:h-20 md:h-20 text-pink-500 animate-pulse" />
              <Heart className="h-16 w-16 md:h-20 md:h-20 text-rose-500 fill-rose-500 animate-bounce delay-100" />
            </div>

            {/* Success Message */}
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-rose-600 dark:text-rose-400 tracking-tight animate-in slide-in-from-bottom duration-700">
                YES! 💍
              </h1>
              <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-rose-700 dark:text-rose-300 animate-in slide-in-from-bottom duration-700 delay-150">
                You said YES to {HUSBAND_NAME}!
              </p>
              <p className="text-lg md:text-xl text-rose-800 dark:text-rose-200 max-w-2xl mx-auto leading-relaxed animate-in slide-in-from-bottom duration-700 delay-300">
                {HUSBAND_NAME} is the happiest person in the world! I can't wait to spend the rest of my life with you. 
                You've made me complete, and I promise to love you more with each passing day.
              </p>
              <p className="text-xl md:text-2xl font-semibold text-rose-600 dark:text-rose-400 animate-in slide-in-from-bottom duration-700 delay-500">
                Forever and always, my love. ❤️
              </p>
            </div>

            {/* Ring Image */}
            <div className="flex justify-center py-4">
              <img
                src="/assets/generated/ring-icon.dim_256x256.png"
                alt="Engagement Ring"
                className="w-32 h-32 md:w-40 md:h-40 animate-spin-slow"
                style={{ animation: 'spin 3s linear infinite' }}
              />
            </div>

            {/* Start Over Button */}
            <div className="pt-8">
              <Button
                onClick={onStartOver}
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 border-2 border-rose-300 dark:border-rose-700 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900 rounded-xl font-semibold shadow-lg"
              >
                <RotateCcw className="mr-2 h-5 w-5" />
                Ask me again
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
