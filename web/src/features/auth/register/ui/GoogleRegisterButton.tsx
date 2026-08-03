// GoogleRegisterButton.tsx
import { Button } from '@/shared/ui/button';
import { FC, useState } from 'react';

interface GoogleRegisterButtonProps {
  isDisabled: boolean;
  pleaseWait: string;
  onLoadingStart: () => void;
  onLoadingComplete?: () => void;
}

export const GoogleRegisterButton: FC<GoogleRegisterButtonProps> = ({
  isDisabled,
  pleaseWait,
  onLoadingStart,
  onLoadingComplete,
}) => {
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const registerWithGoogle = async () => {
    if (isDisabled) return;

    setIsGoogleLoading(true);
    onLoadingStart(); // Disable form

    try {
      // Actual Google OAuth logic here
      // Example:
      // await signInWithGoogle();
      console.log('Google registration initiated');

      // Simulate async operation
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // On success, you might want to handle redirect here
      // or let parent component handle it via callback
    } catch (error) {
      console.error('Google registration failed:', error);
    } finally {
      setIsGoogleLoading(false);
      onLoadingComplete?.(); // Re-enable form if needed
    }
  };

  const isLoading = isDisabled || isGoogleLoading;

  return (
    <Button
      type="button"
      variant="outline"
      className="mb-5 h-11 w-full border-slate-500 bg-white text-slate-900 shadow-sm hover:border-red-500 hover:bg-white hover:text-slate-950 hover:shadow-[0_8px_24px_rgba(220,38,38,0.25)] disabled:opacity-50 disabled:cursor-not-allowed"
      onClick={registerWithGoogle}
      disabled={isLoading}
      aria-busy={isLoading}
    >
      {isLoading ? (
        <span className="flex items-center justify-center">
          <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-red-600 border-t-transparent" />
          {pleaseWait}
        </span>
      ) : (
        <>
          <span
            aria-hidden="true"
            className="mr-2 inline-flex size-6 items-center justify-center rounded-full bg-white text-lg font-bold normal-case text-red-600 shadow-sm ring-1 ring-slate-200"
          >
            G
          </span>
          Google
        </>
      )}
    </Button>
  );
};
