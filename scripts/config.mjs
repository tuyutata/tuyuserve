// 声明途遇服务端的配置需求、操作参数和GitHub工作流坐标。 / Declare TuyuServe configuration requirements, operation parameters, and GitHub workflow coordinates.

export const manifest=Object.freeze({
  "schema": 1,
  "product_id": "tuyuserve",
  "configuration": {
    "id": "tuyuserve",
    "kind": "tuyu",
    "title": "服务端配置",
    "items": [
      {
        "name": "CLOUDFLARE_ACCOUNT",
        "description": "Cloudflare账户编号",
        "accessLevel": "public",
        "kind": "deployment",
        "format": "hex16"
      },
      {
        "name": "TUYUSERVE_BUCKET",
        "description": "Cloudflare导出使用的R2桶名",
        "accessLevel": "public",
        "kind": "runtime",
        "format": "r2_bucket"
      }
    ]
  }
});
export function describeConfiguration(){return JSON.parse(JSON.stringify(manifest));}

// 本产品Workflow坐标声明。 / Workflow-coordinate declarations for this product.
export const workflows=Object.freeze({"cloudflare":"cloudflare.yml","linux-arm":"linuxarm.yml"});

// 只返回声明数据；派发与观察归通用调用方，版本及交付归本仓YAML。 / Return declaration data only; the shared caller owns dispatch/observation, and this repository's YAML owns versions and delivery.
export function describeAction({flow,platform,inputs={}}){
 const workflow=workflows[platform];
 if(flow==='release'&&workflow)return {repository:"tuyutata/tuyuserve",workflow,ref:'main',inputs};
 throw Error('本产品未声明该流程：'+flow+'·'+platform);
}
