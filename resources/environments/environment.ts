// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.
/**
 * 认证服务地址
 */
export const thisProjectUrl = "http://localhost:4200";
export const idpUrl = "https://rdeb-test.star-stella.com:6007/";
export const environment = {
  productionName: 'CRM-TEST',
  production: false,
  limitedOutTime: 60 * 60,
  //the limited time(20*60) without operation
  SpecialCharacter: ['~', '`', '!', '@', '#', '$', '%', '^', '&', '*', '_', '=', '\\', '|', '{', '}', '[', ']', ';', '"', '、', '<', '>',
  '·', '！', '￥', '……', '——', '【', '】', '《', '》', '；', '“', '”', '。'],
  CRMWebAPiiUrl: 'http://localhost:5500/api/',
  // CRMWebAPiiUrl: 'https://rdeb-test.star-stella.com:6037/webapi/api/',
  CoreApiUrl: 'https://rdeb-test.star-stella.com:6001/CoreWebApi/api/v1.0/',
  // CoreApiUrl: 'https://rdeb-test.star-stella.com:6006/Tecat_CoreWebApi/api/v1.0/',
  // HRMWebAPiiUrl: 'https://rdeb-test.star-stella.com:6020/webapi/api/',
  HRMWebAPiiUrl: 'https://rdeb-test.star-stella.com:5555/webapi/api/',
  MAXDBWebAPiiUrl: 'https://rdeb-test.star-stella.com:6003/api/',
  FileServerApiUrl: 'https://rdeb-test.star-stella.com:6002/api/',
  PMSWebAPiiUrl: 'https://pms-rdea.star-stella.com:6003/api/',
  SystemCode:8,
    ESBWebApiUrl: 'https://rdeb-test.star-stella.com:6026/webapi/api',
  CurrentSystemId:9,
  //Crm开发
  CompanyCode: ['Z000', 'Z002', 'Z001'],
  IsTecat: false,
  CEO: 'ST003',
  styles: {
    container: 'container-Star',
    logo: './assets/login/STAr_CI_72pix.png',
    title: './assets/login/CRM_title.png',
    icon: './assets/image/star.ico',
    siteTitle: 'STAr CRM',
    orgTitle: 'STAr Organization',
    companyName: 'STAr Technologies, Inc.',
    companyCode: '1000',
  },
  //Tecat开发
  // CompanyCode:['0','02','01'],
  // IsTecat:true,
  // styles: {
  //   container: "container-Tecat",
  //   logo: "./assets/login/STAr_CI_73pix.png",
  //   title: "./assets/login/teactTitle.png",
  //   icon: "./assets/image/teCat.ico",
  //   siteTitle: "TeCat CRM",
  //   orgTitle : "Tecat Organization",
  // },

  openIdConnectSettings: {
    authority: `${idpUrl}`,
    client_id: 'CRM Mobile and PC',

    post_logout_redirect_uri: `${thisProjectUrl}`,
    silent_redirect_uri: `${thisProjectUrl}/assets/oidc/silent-callback.html`,
    redirect_uri: `${thisProjectUrl}/assets/oidc/signin-callback.html`,
    scope: 'openid profile offline_access STAr_Api',
    response_type: 'id_token token',
    automaticSilentRenew: true,
  },
  PodDeptCode: ['80000313'],
};
/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.
