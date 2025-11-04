import { Tool, ToolType } from './types';

export const TOOLS: Tool[] = [
  {
    id: ToolType.ChangeClothes,
    titleKey: 'toolChangeClothesTitle',
    descriptionKey: 'toolAssistMessageChangeClothes',
    imageUrl: 'https://storage.googleapis.com/aall-static-assets/am-ugc/photo-1720516318956-2e811c7f99dc.jpeg',
    prompt: 'Take the person from the first image and realistically dress them in clothing that mimics the texture, pattern, and style of the second image. The final image should be high-quality, photorealistic, and seamlessly integrate the new clothing onto the person, maintaining their original pose and features.',
    labels: {
      image1Key: 'baseImageLabel',
      image2Key: 'magicMaterialLabel'
    }
  },
  {
    id: ToolType.HugYoungerSelf,
    titleKey: 'toolHugYoungerSelfTitle',
    descriptionKey: 'toolAssistMessageHugYoungerSelf',
    imageUrl: 'https://storage.googleapis.com/aall-static-assets/am-ugc/photo-1720516413123-5e7e01b1b4a3.jpeg',
    prompt: 'Create a heartwarming and photorealistic image where the person from the first image is embracing the child (or subject) from the second image. The person in the first image should be depicted as their current age, while the subject in the second image should appear as a younger version. The composition should be emotionally resonant, with realistic lighting and shadows to create a seamless, believable interaction between the two figures.',
    labels: {
      image1Key: 'baseImageLabel',
      image2Key: 'magicMaterialLabel'
    }
  },
  {
    id: ToolType.CountryFlag,
    titleKey: 'toolCountryFlagTitle',
    descriptionKey: 'toolAssistMessageCountryFlag',
    imageUrl: 'https://storage.googleapis.com/aall-static-assets/am-ugc/photo-1720516527027-14220b33c5e8.jpeg',
    prompt: 'Create a dramatic, cinematic portrait of the person from the first image. They should be wrapped in the flag from the second image. The background should be completely black. Use strong, dramatic backlighting to create a silhouette effect and highlight the person\'s features and the flag\'s texture. In the dark background, subtly and artistically incorporate the most famous landmark of the flag\'s country, appearing as a faint, ethereal element.',
    labels: {
      image1Key: 'baseImageLabel',
      image2Key: 'magicMaterialLabel'
    }
  },
  {
    id: ToolType.TryHijab,
    titleKey: 'toolTryHijabTitle',
    descriptionKey: 'toolAssistMessageTryHijab',
    imageUrl: 'https://storage.googleapis.com/aall-static-assets/am-ugc/photo-1720516606015-38c23c723793.jpeg',
    prompt: 'Take the person from the first image and realistically place the hijab (or cultural headwear) from the second image on their head. The result must be a high-quality, respectful, and realistic portrait. Ensure the hijab drapes naturally, respecting the person\'s head shape and features. The lighting should be soft and flattering, and the image quality should be automatically enhanced for a beautiful final result.',
    labels: {
      image1Key: 'baseImageLabel',
      image2Key: 'magicMaterialLabel'
    }
  },
];

export const ASPECT_RATIO_OPTIONS = ['1:1', '16:9', '9:16', '4:3', '3:4'];