export function buildSplitClips({
  element,
  position,
  getId,
  offsetKey,
  elementIdPrefix,
}) {
  const firstClipDuration = position - element.timeFrame.start;
  const baseProperties = element.properties || {};

  const originalOffset =
    offsetKey && baseProperties[offsetKey] != null ? baseProperties[offsetKey] : 0;

  const firstId = getId();
  const secondId = getId();

  const withClipProperties = (id, extraOffset = 0) => {
    // Keep original properties by default.
    const next = { ...baseProperties };

    if (elementIdPrefix) {
      next.elementId = `${elementIdPrefix}-${id}`;
    }
    if (offsetKey) {
      next[offsetKey] = originalOffset + extraOffset;
    }

    return next;
  };

  const first = {
    ...element,
    id: firstId,
    timeFrame: {
      start: element.timeFrame.start,
      end: position,
    },
    properties: withClipProperties(firstId, 0),
  };

  const second = {
    ...element,
    id: secondId,
    timeFrame: {
      start: position,
      end: element.timeFrame.end,
    },
    properties: withClipProperties(secondId, firstClipDuration),
  };

  return [first, second];
}

