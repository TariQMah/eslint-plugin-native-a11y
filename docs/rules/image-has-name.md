# `native-a11y/image-has-name`

Require an accessible name on `Image`, or mark it decorative.

**Configs:** `strict`

## Why

Screen readers announce an image with no name as just "image", so people cannot tell what it shows. A name from the image's own props — `accessibilityLabel`, `aria-label` or `title` — tells them. A name on a parent `View` does not count: it names the view, not the image.

If the image is decorative, say so with `accessible={false}` (or `aria-hidden`) instead of giving it a name. A name that is dynamic — a variable, a call, or a spread — is left alone: the rule only reports a name it can see is empty, or no name at all.

This mirrors the `image-has-name` audit rule in `packages/native-a11y`, which checks the same thing at test time.

**WCAG:** [1.1.1 Non-text Content](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html) (Level A)

## Examples

Incorrect:

```tsx
<Image source={cat} />
<Image accessibilityLabel="" source={cat} />
<View accessibilityLabel="A cat">
  <Image source={cat} />
</View>
```

Correct:

```tsx
<Image accessibilityLabel="A cat sitting on a windowsill" source={cat} />
<Image aria-label="A cat sitting on a windowsill" source={cat} />
<Image title="A cat sitting on a windowsill" source={cat} />
<Image accessible={false} source={decoration} />
```

## Options

None.

## Compared with eslint-plugin-react-native-a11y

New rule.
