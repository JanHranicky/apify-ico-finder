import { ARES_API, buildApiUrl } from '../utils/consts.js';
import { apiCall } from '../utils/genericFunctions.js';


// ARES Service Class
export class AresService {
    /**
     * Get company data by ICO from SZR registry
     */
    static async getCompanyBySzr(ico: string) {
        try {
            const response = await apiCall(buildApiUrl(ARES_API, 'SZR', ico), {
                timeout: 15000,
            });
            
            console.log(JSON.stringify(response));
            // return response.ekonomickeSubjekty?.[0] || null;
        } catch (error) {
            console.error(`Error fetching company data for ICO ${ico}:`, error);
            throw error;
        }
    }

}
