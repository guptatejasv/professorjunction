declare module 'react-native-share' {
  /**
   * Minimal option set used in this project. Expand as needed.
   */
  interface ShareOptions {
    message?: string;
    title?: string;
    url?: string;
    // other fields like subject, excludedActivityTypes, etc. can be added later
    [key: string]: any;
  }

  interface ShareResponse {
    success: boolean;
    // could include other response metadata
    [key: string]: any;
  }

  const Share: {
    open(options: ShareOptions): Promise<ShareResponse>;
    // other methods such as shareSingle, isPackageInstalled, etc. can be added later
  };

  export default Share;
}
