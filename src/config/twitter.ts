import { TwitterApi } from 'twitter-api-v2';
import env from '../../env';


const twitterClient = new TwitterApi({
  appKey: env?.TWITTER_API_KEY!,
  appSecret: env?.TWITTER_API_KEY_SECRET!,
  accessToken: env?.TWITTER_ACCESS_TOKEN!,
  accessSecret: env?.TWITTER_ACCESS_TOKEN_SECRET!,
});




export { twitterClient}


export default twitterClient;
