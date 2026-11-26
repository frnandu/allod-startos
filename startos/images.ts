// Images: one tag for all four, from Allod's release pipeline. Release tags are
// multi-arch (amd64 + arm64), so the package builds for both (`ARCHES` in the Makefile).
export const imageTag = '0.4.0'
export const imageArch = ['x86_64', 'aarch64'] as ['x86_64', 'aarch64']
