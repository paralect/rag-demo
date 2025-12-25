import { routeUtil } from 'utils';

import chat from './actions/chat';
import deleteFile from './actions/delete';
import listFiles from './actions/list';
import upload from './actions/upload';

const publicRoutes = routeUtil.getRoutes([]);

const privateRoutes = routeUtil.getRoutes([chat, upload, listFiles, deleteFile]);

export default {
  publicRoutes,
  privateRoutes,
};
