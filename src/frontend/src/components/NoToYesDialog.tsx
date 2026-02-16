import { useEffect } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { HUSBAND_NAME } from '@/config/proposalConfig';

interface NoToYesDialogProps {
  open: boolean;
  onConfirm: () => void;
}

export default function NoToYesDialog({ open, onConfirm }: NoToYesDialogProps) {
  useEffect(() => {
    if (open) {
      // Auto-redirect to Yes after a brief moment
      const timer = setTimeout(() => {
        onConfirm();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [open, onConfirm]);

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-md bg-gradient-to-br from-rose-50 to-pink-100 dark:from-rose-950 dark:to-pink-950 border-2 border-rose-300 dark:border-rose-700">
        <DialogHeader>
          <DialogTitle className="text-2xl text-rose-700 dark:text-rose-300 flex items-center gap-2">
            <Heart className="h-6 w-6 fill-rose-500 text-rose-500" />
            Wait a moment...
          </DialogTitle>
          <DialogDescription className="text-lg text-rose-800 dark:text-rose-200 pt-4">
            <span className="font-bold text-rose-700 dark:text-rose-300">{HUSBAND_NAME}</span> knows you meant to say <span className="font-bold text-rose-600 dark:text-rose-400">YES</span>! 
            Let me help you with that... 💕
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-center py-6">
          <Sparkles className="h-16 w-16 text-rose-500 animate-pulse" />
        </div>
        <DialogFooter>
          <Button
            onClick={onConfirm}
            className="w-full bg-rose-600 hover:bg-rose-700 text-white text-lg py-6 rounded-xl font-bold shadow-lg"
          >
            <Heart className="mr-2 h-5 w-5 fill-current" />
            Yes, I'll marry you!
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
