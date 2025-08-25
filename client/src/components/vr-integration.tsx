import { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Glasses, 
  Smartphone, 
  Monitor, 
  Settings, 
  Play,
  Pause,
  Volume2,
  VolumeX,
  RotateCcw,
  Maximize,
  AlertCircle,
  CheckCircle
} from "lucide-react";

interface VRIntegrationProps {
  children: React.ReactNode;
  environmentName: string;
}

export default function VRIntegration({ children, environmentName }: VRIntegrationProps) {
  const { toast } = useToast();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVRMode, setIsVRMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [vrSupported, setVRSupported] = useState(false);
  const [vrDevice, setVRDevice] = useState<string>('');
  const [gyroEnabled, setGyroEnabled] = useState(false);

  // Check VR support and device capabilities
  useEffect(() => {
    const checkVRSupport = async () => {
      try {
        // Check for WebXR support
        if ('xr' in navigator) {
          const isSupported = await (navigator as any).xr.isSessionSupported('immersive-vr');
          setVRSupported(isSupported);
          if (isSupported) {
            setVRDevice('WebXR Compatible');
          }
        } else if ('getVRDisplays' in navigator) {
          // Fallback to WebVR
          const displays = await (navigator as any).getVRDisplays();
          if (displays.length > 0) {
            setVRSupported(true);
            setVRDevice(displays[0].displayName);
          }
        }

        // Check for device orientation support (mobile VR)
        if ('DeviceOrientationEvent' in window) {
          setGyroEnabled(true);
          if (!vrSupported) {
            setVRSupported(true);
            setVRDevice('Mobile VR (Gyroscope)');
          }
        }
      } catch (error) {
        console.log('VR check failed:', error);
      }
    };

    checkVRSupport();
  }, []);

  // Handle VR mode toggle
  const toggleVRMode = async () => {
    if (!vrSupported) {
      toast({
        title: "VR Not Supported",
        description: "Your device doesn't support VR. Try using a VR headset or mobile device.",
        variant: "destructive",
      });
      return;
    }

    try {
      if (!isVRMode) {
        // Enter VR mode
        if ('xr' in navigator) {
          // WebXR implementation
          const session = await (navigator as any).xr.requestSession('immersive-vr');
          setIsVRMode(true);
          toast({
            title: "VR Mode Active",
            description: `Welcome to ${environmentName} in VR!`,
          });
          
          session.addEventListener('end', () => {
            setIsVRMode(false);
          });
        } else {
          // Fallback to fullscreen mobile VR
          await enterFullscreenVR();
        }
      } else {
        // Exit VR mode
        setIsVRMode(false);
        if (document.fullscreenElement) {
          document.exitFullscreen();
        }
      }
    } catch (error) {
      console.error('VR mode error:', error);
      toast({
        title: "VR Error",
        description: "Failed to enter VR mode. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Fallback fullscreen VR for mobile devices
  const enterFullscreenVR = async () => {
    if (containerRef.current) {
      try {
        await containerRef.current.requestFullscreen();
        setIsFullscreen(true);
        setIsVRMode(true);
        
        // Enable device orientation for mobile VR
        if ('DeviceOrientationEvent' in window && typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
          const permission = await (DeviceOrientationEvent as any).requestPermission();
          if (permission === 'granted') {
            toast({
              title: "Mobile VR Ready",
              description: "Put your phone in a VR headset for the best experience!",
            });
          }
        }
      } catch (error) {
        console.error('Fullscreen error:', error);
      }
    }
  };

  // Handle fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
      if (!document.fullscreenElement && isVRMode) {
        setIsVRMode(false);
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, [isVRMode]);

  // VR Controls overlay
  const VRControls = () => (
    <div className="absolute top-4 right-4 z-50 space-y-2">
      <Button
        onClick={toggleVRMode}
        variant={isVRMode ? "destructive" : "default"}
        className={`${isVRMode 
          ? 'bg-red-500 hover:bg-red-600' 
          : 'bg-blue-500 hover:bg-blue-600'} text-white`}
      >
        <Glasses className="h-4 w-4 mr-2" />
        {isVRMode ? 'Exit VR' : 'Enter VR'}
      </Button>
      
      {isVRMode && (
        <div className="bg-black/80 text-white p-3 rounded-lg text-sm max-w-xs">
          <p className="font-medium mb-1">VR Mode Active</p>
          <p className="text-xs opacity-75">
            {vrDevice === 'Mobile VR (Gyroscope)' 
              ? 'Move your device to look around'
              : 'Use your VR headset controls to navigate'
            }
          </p>
        </div>
      )}
    </div>
  );

  // VR Setup Instructions
  const VRSetupCard = () => (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Glasses className="h-5 w-5" />
          VR Experience Setup
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 border rounded-lg">
            <Glasses className="h-8 w-8 mx-auto mb-2 text-blue-500" />
            <h4 className="font-medium mb-1">VR Headset</h4>
            <p className="text-sm text-gray-600">Oculus, HTC Vive, or WebXR compatible headset</p>
            {vrSupported && vrDevice !== 'Mobile VR (Gyroscope)' && (
              <Badge variant="default" className="mt-2">
                <CheckCircle className="h-3 w-3 mr-1" />
                Detected
              </Badge>
            )}
          </div>
          
          <div className="text-center p-4 border rounded-lg">
            <Smartphone className="h-8 w-8 mx-auto mb-2 text-green-500" />
            <h4 className="font-medium mb-1">Mobile VR</h4>
            <p className="text-sm text-gray-600">Google Cardboard, Samsung Gear VR, or similar</p>
            {gyroEnabled && (
              <Badge variant="default" className="mt-2">
                <CheckCircle className="h-3 w-3 mr-1" />
                Ready
              </Badge>
            )}
          </div>
          
          <div className="text-center p-4 border rounded-lg">
            <Monitor className="h-8 w-8 mx-auto mb-2 text-purple-500" />
            <h4 className="font-medium mb-1">Desktop Mode</h4>
            <p className="text-sm text-gray-600">Immersive fullscreen experience</p>
            <Badge variant="secondary" className="mt-2">
              Always Available
            </Badge>
          </div>
        </div>
        
        {!vrSupported && (
          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-start gap-2">
              <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-yellow-800">VR not detected</p>
                <p className="text-yellow-700">
                  For the best VR experience, use a compatible headset or mobile device with gyroscope.
                </p>
              </div>
            </div>
          </div>
        )}
        
        <div className="mt-4 text-center">
          <Button 
            onClick={toggleVRMode}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white"
            disabled={!vrSupported}
          >
            <Glasses className="h-4 w-4 mr-2" />
            {vrSupported ? `Start VR Experience` : 'VR Not Available'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <VRSetupCard />
      
      <div 
        ref={containerRef}
        className={`relative ${isVRMode ? 'vr-container' : ''}`}
        style={{
          background: isVRMode ? '#000' : 'transparent',
          minHeight: isVRMode ? '100vh' : 'auto'
        }}
      >
        {children}
        <VRControls />
        
        {/* VR Mode styles */}
        <style jsx>{`
          .vr-container {
            position: ${isFullscreen ? 'fixed' : 'relative'};
            top: ${isFullscreen ? '0' : 'auto'};
            left: ${isFullscreen ? '0' : 'auto'};
            width: ${isFullscreen ? '100vw' : '100%'};
            height: ${isFullscreen ? '100vh' : 'auto'};
            z-index: ${isFullscreen ? '9999' : 'auto'};
          }
          
          .vr-container canvas {
            width: 100% !important;
            height: 100% !important;
          }
        `}</style>
      </div>
    </div>
  );
}