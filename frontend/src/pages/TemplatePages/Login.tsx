import { OriasLoginPortal, type OriasLoginEnterPayload } from '@orias/ui';

interface LoginProps {
  onEnterApp?: (payload: OriasLoginEnterPayload) => void;
}

export function Login({ onEnterApp }: LoginProps) {
  return (
    <div className="w-full" data-testid="template-login-section">
      <OriasLoginPortal
        accent="orias"
        surface="page"
        mascotVariant="trio"
        showGateArch
        enableSocialLogin
        onEnterApp={onEnterApp}
        testId="template-login-portal"
      />
    </div>
  );
}
