function getUserInterface() {
  // viewMode: 0 default, 1 low power (always-on), 2 preview (picker thumbnail)
  var view = 'wf';
  switch (+translate('[viewMode]')) {
    case 1:
      view = 'wf-lowp';
      break;
    case 2:
      view = 'wf-preview';
      break;
    default:
      view = 'wf';
      break;
  }
  return { template: view };
}
