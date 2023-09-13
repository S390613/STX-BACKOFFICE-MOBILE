/**
 * Returns the value of a specified XML tag within an XML string.
 *
 * @param {string} xmlString - the XML string to search for the tag value
 * @param {string} tagName - the name of the tag to find the value for
 * @return {string | null} - the value of the specified tag or null if not found
 */
export function getValue(xmlString: string, tagName: string) {
  const tagStart = `<${tagName}>`;
  const tagEnd = `</${tagName}>`;

  const startIndex = xmlString.indexOf(tagStart);
  const endIndex = xmlString.indexOf(tagEnd);

  if (startIndex !== -1 && endIndex !== -1 && startIndex < endIndex) {
    const contentStartIndex = startIndex + tagStart.length;
    const tagContents = xmlString.substring(contentStartIndex, endIndex);
    return tagContents;
  }

  return null;
}
