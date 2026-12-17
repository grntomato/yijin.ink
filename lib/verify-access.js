import { createRemoteJWKSet, jwtVerify } from "jose";

export async function verifyAccess(request, env) {
  const token = request.headers.get("Cf-Access-Jwt-Assertion");
  if (!token) return false;

  const teamDomain = env.CF_ACCESS_TEAM_DOMAIN;
  const certsUrl = new URL("/cdn-cgi/access/certs", teamDomain);
  const publicKeys = createRemoteJWKSet(certsUrl);

  await jwtVerify(token, publicKeys, {
    issuer: teamDomain,
    audience: env.CF_ACCESS_AUD,
  });

  return true;
}