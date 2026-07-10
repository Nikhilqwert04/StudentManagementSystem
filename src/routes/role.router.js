import { Router } from 'express';
import verifyJWT, { verifyAdmin, verifyRole } from '../middewares/auth.middleware.js';
import { roleAdmin, roleStudent, deleteStudent, addNewStudent } from '../controllers.js/role.js';
const router = Router();

router.route('/admin').get(verifyJWT,verifyAdmin, roleAdmin);
router.route('/student').get(verifyJWT,verifyRole, roleStudent);
router.route('/delete/:id').delete(verifyJWT,verifyAdmin, deleteStudent);
router.route("/newstudent").post(verifyJWT,verifyAdmin, addNewStudent);
export default router;
