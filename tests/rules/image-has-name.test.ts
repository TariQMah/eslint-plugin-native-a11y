import rule from '../../src/rules/image-has-name';
import { jsxTester, tsxTester } from '../helpers/rule-tester';

jsxTester.run('image-has-name', rule, {
  valid: [
    // Named with each name prop.
    '<Image accessibilityLabel="A cat sitting on a windowsill" />',
    '<Image aria-label="A cat sitting on a windowsill" />',
    '<Image title="A cat sitting on a windowsill" />',
    // Dynamic names may hold text: only a name known to be empty is reported.
    '<Image accessibilityLabel={alt} />',
    '<Image accessibilityLabel={t("cat")} />',
    '<Image accessibilityLabel={`${animal} on a windowsill`} />',
    // An array value is dynamic, not a name.
    '<Image accessibilityLabel={["A cat"]} />',
    // A spread may carry the name.
    '<Image {...props} />',
    // Decorative images need no name.
    '<Image accessible={false} />',
    '<Image aria-hidden />',
    '<Image accessibilityElementsHidden importantForAccessibility="no-hide-descendants" />',
    // A name on the parent does not count, but this image has its own.
    '<View accessibilityLabel="A cat"><Image accessibilityLabel="A cat sitting on a windowsill" /></View>',
    // Other components are someone else's job.
    '<Avatar source={cat} />',
    "import { Image } from './components';\nconst f = () => <Image source={cat} />;",
    // expo-image, named (plain and aliased).
    "import { Image } from 'expo-image';\nconst f = () => <Image accessibilityLabel=\"A cat\" source={cat} />;",
    "import { Image as ExpoImage } from 'expo-image';\nconst f = () => <ExpoImage accessibilityLabel=\"A cat\" source={cat} />;",
    // Aliased react-native Image, named.
    "import { Image as RNImage } from 'react-native';\nconst f = () => <RNImage accessibilityLabel=\"A cat\" source={cat} />;",
  ],
  invalid: [
    {
      code: '<Image source={cat} />',
      errors: [{ messageId: 'missingName' }],
    },
    {
      code: '<Image />',
      errors: [{ messageId: 'missingName' }],
    },
    // A name on the parent does not count.
    {
      code: '<View accessibilityLabel="A cat"><Image source={cat} /></View>',
      errors: [{ messageId: 'missingName' }],
    },
    // An empty name is reported.
    {
      code: '<Image accessibilityLabel="" />',
      errors: [{ messageId: 'emptyName', data: { prop: 'accessibilityLabel' } }],
    },
    {
      code: '<Image aria-label=" " />',
      errors: [{ messageId: 'emptyName', data: { prop: 'aria-label' } }],
    },
    {
      code: '<Image title="" />',
      errors: [{ messageId: 'emptyName', data: { prop: 'title' } }],
    },
    // Hidden on iOS only is usually a bug, so it still needs a name.
    {
      code: '<Image accessibilityElementsHidden source={cat} />',
      errors: [{ messageId: 'missingName' }],
    },
    // expo-image without a name.
    {
      code: "import { Image } from 'expo-image';\nconst f = () => <Image source={cat} />;",
      errors: [{ messageId: 'missingName' }],
    },
    // Aliased react-native Image without a name.
    {
      code: "import { Image as RNImage } from 'react-native';\nconst f = () => <RNImage source={cat} />;",
      errors: [{ messageId: 'missingName' }],
    },
  ],
});

tsxTester.run('image-has-name (TSX)', rule, {
  valid: [
    'const f = (p: Props) => <Image accessibilityLabel={p.alt as string} source={cat} />;',
    'const f = (p: Props) => <Image {...(p as ImageProps)} />;',
  ],
  invalid: [
    {
      code: 'const f = () => <Image accessibilityLabel={"" as string} />;',
      errors: [{ messageId: 'emptyName', data: { prop: 'accessibilityLabel' } }],
    },
    {
      code: "import { Image } from 'expo-image';\nconst f = () => <Image source={cat} />;",
      errors: [{ messageId: 'missingName' }],
    },
  ],
});
