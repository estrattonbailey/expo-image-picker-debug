import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import {launchImageLibraryAsync, UIImagePickerPreferredAssetRepresentationMode} from 'expo-image-picker'

export default function App() {
  const [assets, setAssets] = useState([])

  return (
    <View style={{
      backgroundColor: 'white',
      paddingVertical: 64,
      paddingHorizontal: 24,
      flex: 1,
    }}>
      <Pressable
        onPress={async () => {
          const {canceled, assets} = await launchImageLibraryAsync({
            exif: false,
            mediaTypes: ['images', 'videos'],
            quality: 1,
            allowsMultipleSelection: true,
            selectionLimit: 4,
            legacy: true,
            base64: false,
            preferredAssetRepresentationMode:
              UIImagePickerPreferredAssetRepresentationMode.Current,
            videoMaxDuration: 3600,
          })

          if (!canceled) {
            setAssets(assets)
          }
        }}
      >
        <Text>
          Pick Image
        </Text>
      </Pressable>

      <View style={{
        gap: 16,
      }}>
        {assets.map(a => (
          <Text key={a.uri}>{JSON.stringify({
            width: a.width,
            height: a.height,
          }, null, 2)}</Text>
        ))}
      </View>
    </View>
  );
}
