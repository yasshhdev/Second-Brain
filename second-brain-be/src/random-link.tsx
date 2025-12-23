export   function generateRandomLink() {
  const random = Math.random().toString(36).substring(2, 10);
   return `https://example.com/${random}`;
}