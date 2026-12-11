import React, { useState, useEffect } from 'react';
import { WifiOff, Wifi, CheckCircle2 } from 'lucide-react';

export const OfflineBanner: React.FC = () => {
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [showNotification, setShowNotification] = useState<boolean>(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 4000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowNotification(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline && !showNotification) return null;

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 max-w-md p-4 rounded-xl shadow-parchment-lg border transition-all duration-300 ${
        isOnline
          ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
          : 'bg-amber-50 border-amber-300 text-amber-900'
      }`}
    >
      <div className="flex items-start gap-3">
        {isOnline ? (
          <div className="p-2 bg-emerald-100 rounded-lg text-emerald-700">
            <Wifi className="w-5 h-5" />
          </div>
        ) : (
          <div className="p-2 bg-amber-100 rounded-lg text-amber-700">
            <WifiOff className="w-5 h-5" />
          </div>
        )}
        <div className="flex-1">
          <div className="font-semibold text-sm flex items-center gap-1.5">
            {isOnline ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ऑनलाइन मोड सक्रिय (Online Connected)
              </>
            ) : (
              <>
                <WifiOff className="w-4 h-4 text-amber-600" />
                ऑफलाइन मोड सक्रिय (Offline Ready)
              </>
            )}
          </div>
          <p className="text-xs mt-1 opacity-90 leading-relaxed">
            {isOnline
              ? 'इंटरनेट कनेक्शन जोडले गेले आहे. तुमचे लिप्यंतर डेटा सुरक्षितपणे सिंक होत आहे.'
              : 'चिंता नको! LipiSetu पूर्णपणे ऑफलाइन चालते. स्थानिक शब्दकोश, मोडी कीबोर्ड व जतन केलेला डेटा इंटरनेटशिवाय अखंड सुरू राहील.'}
          </p>
        </div>
      </div>
    </div>
  );
};

