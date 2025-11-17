import { Image, StatusBar, Text, TextInput, View } from 'react-native'
import HeaderComponentText from '@/components/HeaderComponentText'
import React, { useMemo, useState } from 'react'
import { images } from '@/constants'
import { useAuthStore } from '@/store/useAuthStore'
import { useAuth } from '@/hooks/useAuth'
import CustomButton from '@/components/CustomButton'

export default function EditAccount() {
  const { user } = useAuthStore()
  const { updateProfileMutation } = useAuth()

  const current = useMemo(() => user?.data || user || null, [user])

  const [fullName, setFullName] = useState<string>(current?.fullName || '')
  const [email] = useState<string>(current?.email || '')

  const onSave = () => {
    if (fullName?.trim() && fullName !== current?.fullName) {
      updateProfileMutation.mutate({ fullName: fullName.trim() })
    }
  }

  return (
    <View>
      <StatusBar translucent backgroundColor={'transparent'} barStyle="light-content" />
      <HeaderComponentText title="Chỉnh sửa thông tin" />
      <View className="px-4">
        <View className="flex-row gap-4 items-center">
          <Image
            source={current?.avatarUrl ? { uri: current?.avatarUrl } : images.avatar}
            className="w-[96px] h-[96px] rounded-full"
            resizeMode="cover"
          />
          <View className="flex-col flex-shrink-0">
            <Text className="text-xl text-[#212B36]">{fullName || 'User'}</Text>
            <Text className="text-sm text-[#637381]">{email || 'user@example.com'}</Text>
          </View>
        </View>

        <Text className="text-[#637381] mt-4 mb-2">Tên</Text>
        <TextInput
          placeholderTextColor="#637381"
          placeholder="Tên"
          autoCapitalize="none"
          className="border border-[#63738152] text-[#212B36] h-12 rounded-2xl px-4 py-3 mb-2 text-base"
          value={fullName}
          onChangeText={setFullName}
          editable={!updateProfileMutation.isPending}
        />

        <Text className="text-[#637381] mt-4 mb-2">Email</Text>
        <TextInput
          placeholderTextColor="#637381"
          placeholder="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          className="border border-[#63738152] h-12 text-[#212B36] rounded-2xl px-4 py-3 mb-2 text-base opacity-60"
          value={email}
          editable={false}
        />

        <CustomButton
          title={updateProfileMutation.isPending ? 'Đang lưu...' : 'Lưu thay đổi'}
          onPress={onSave}
          containerStyle="mt-4 bg-[#FF9315]"
          textStyle="text-white"
          isLoading={updateProfileMutation.isPending}
        />
      </View>
    </View>
  )
}
