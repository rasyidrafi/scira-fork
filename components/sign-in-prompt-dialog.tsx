'use client';

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from '@/components/ui/drawer';
import { useIsMobile } from '@/hooks/use-mobile';
import Link from 'next/link';
import type { OAuthProvider } from '@/lib/oauth-config';
import { OAuthButtons } from './oauth-buttons';

interface SignInPromptDialogProps {
  providers: OAuthProvider[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SignInPromptDialog({ open, onOpenChange, providers }: SignInPromptDialogProps) {
  const isMobile = useIsMobile();

  const content = (
    <>
      {/* Compact Header */}
      <div className="mb-6">
        <h2 className="text-lg font-medium text-foreground mb-1">Sign in to continue</h2>
        <p className="text-sm text-muted-foreground">Save conversations and sync across devices</p>
      </div>

      {/* Auth Options */}
      <div className="space-y-2 mb-4">
        <OAuthButtons providers={providers} callbackURL="/" />
      </div>

      {/* Divider */}
      <div className="relative my-4">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border"></div>
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="px-2 bg-background text-muted-foreground">or</span>
        </div>
      </div>

      {/* Guest Option */}
      <Button variant="ghost" onClick={() => onOpenChange(false)} className="w-full h-10 font-normal text-sm">
        Continue without account
      </Button>

      {/* Legal */}
      <p className="text-xs text-muted-foreground text-center mt-4">
        By continuing, you accept our{' '}
        <Link href="/terms" className="underline underline-offset-2 hover:text-foreground">
          Terms
        </Link>
        {' & '}
        <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-foreground">
          Privacy Policy
        </Link>
      </p>
    </>
  );

  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent className="max-h-[85vh] px-6 pb-6">
          <DrawerHeader className="px-0 pt-4 pb-0 font-be-vietnam-pro">
            <DrawerTitle className="text-lg font-medium">Sign in to continue</DrawerTitle>
            <p className="text-sm text-muted-foreground pt-1">Save conversations and sync across devices</p>
          </DrawerHeader>
          <div className="overflow-y-auto pt-4">
            {/* Auth Options */}
            <div className="space-y-2 mb-4">
              <OAuthButtons providers={providers} callbackURL="/" />
            </div>

            {/* Divider */}
            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-2 bg-background text-muted-foreground">or</span>
              </div>
            </div>

            {/* Guest Option */}
            <Button variant="ghost" onClick={() => onOpenChange(false)} className="w-full h-10 font-normal text-sm">
              Continue without account
            </Button>

            {/* Legal */}
            <p className="text-xs text-muted-foreground text-center mt-4">
              By continuing, you accept our{' '}
              <Link href="/terms" className="underline underline-offset-2 hover:text-foreground">
                Terms
              </Link>
              {' & '}
              <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-foreground">
                Privacy Policy
              </Link>
            </p>
          </div>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[360px] p-6 gap-0">{content}</DialogContent>
    </Dialog>
  );
}
