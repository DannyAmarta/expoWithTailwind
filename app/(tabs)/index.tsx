import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { verifyInstallation } from 'nativewind';

export default function HomeScreen() {
  const [status, setStatus] = useState('Checking NativeWind...');

  useEffect(() => {
    try {
      verifyInstallation();
      setStatus('NativeWind is working on this device.');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'NativeWind check failed.');
    }
  }, []);

  return (
    <View className="flex-1 items-center justify-center bg-emerald-200 px-6">
      <Text className="text-center text-2xl font-bold text-blue-600">
        Welcome to Nativewind!
      </Text>
      <Text className="mt-4 text-center text-base text-slate-900">{status}</Text>
    </View>
  );
}
