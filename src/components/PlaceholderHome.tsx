import { Pressable, Text, View } from 'react-native'
import { useAuth } from '@/context/AuthContext'

export default function PlaceholderHome({ label }: { label: string }) {
  const { user, signOut } = useAuth()

  return (
    <View style={{ flex: 1, backgroundColor: '#F6F5F0', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
      <Text style={{ fontSize: 22, fontFamily: 'Manrope_800ExtraBold', color: '#0A0A0A' }}>{label}</Text>
      <Text style={{ fontSize: 14, fontFamily: 'Manrope_500Medium', color: '#3F3F3B' }}>
        Logged in as {user?.name} ({user?.email})
      </Text>
      <Pressable
        onPress={signOut}
        style={{ backgroundColor: '#C6FF00', paddingHorizontal: 32, height: 52, borderRadius: 15, alignItems: 'center', justifyContent: 'center' }}
      >
        <Text style={{ fontSize: 15, fontFamily: 'Manrope_800ExtraBold', color: '#0A0A0A' }}>Log out</Text>
      </Pressable>
    </View>
  )
}