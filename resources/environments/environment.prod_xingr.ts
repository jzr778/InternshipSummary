
export const thisProjectUrl = "https://crm.xingr.com:5500";
export const idpUrl = "https://unification-certificate.xingr.com:6088/";

export const environment = {
  productionName: 'CRM',
  production: true,
  limitedOutTime: 20 * 60, // the limited time(20 * 60) without operation
  SpecialCharacter: ['~', '`', '!', '@', '#', '$', '%', '^', '&', '*', '_', '=', '\\', '|', '{', '}', '[', ']', ';', '"', '、', '<', '>',
    '·', '！', '￥', '……', '——', '【', '】', '《', '》', '；', '“', '”', '。'],
  CRMWebAPiiUrl: 'https://crm-mobile.xingr.com:6095/api/',
  CoreApiUrl: 'https://ees.xingr.com:8085/CoreWebApi/api/v1.0/',
  HRMWebAPiiUrl: 'https://hrm.xingr.com:6021/webapi/api/',
  FileServerApiUrl: 'https://file-server.xingr.com:9004/api/',
  ESBWebApiUrl: 'https://rdeb-test.star-stella.com:6026/webapi/api',
  CurrentSystemId: 9,
  CompanyCode: ['Z000', 'Z002', 'Z001'],
  IsTecat: false,
  SystemCode:8,
  CEO: 'CA0001',
  styles: {
    container: 'container-Star',
    logo: './assets/login/Xingr_CI.png',
    title: './assets/login/CRM_title.png',
    icon: './assets/image/xingr.ico',
    siteTitle: 'XingR CRM',
    orgTitle: 'XingR Organization',
    companyName: 'XingR Technologies, Inc.',
    companyCode: '1000',
  },
  openIdConnectSettings: {
    authority: `${idpUrl}`,
    client_id: 'CRM Mobile and PC',
    post_logout_redirect_uri: `${thisProjectUrl}`,

    scope: 'openid profile offline_access STAr_Api',
    response_type: 'id_token token',
    automaticSilentRenew: true,
    redirect_uri: `${thisProjectUrl}/assets/oidc/signin-callback.html`,
    silent_redirect_uri: `${thisProjectUrl}/assets/oidc/silent-callback.html`,
  },
  PodDeptCode: ['80000313'],
};
