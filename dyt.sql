/*
 Navicat MySQL Dump SQL

 Source Server         : aliyun
 Source Server Type    : MySQL
 Source Server Version : 80027 (8.0.27)
 Source Host           : 47.110.41.163:3306
 Source Schema         : dyt

 Target Server Type    : MySQL
 Target Server Version : 80027 (8.0.27)
 File Encoding         : 65001

 Date: 02/07/2025 13:56:26
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for ad
-- ----------------------------
DROP TABLE IF EXISTS `ad`;
CREATE TABLE `ad`  (
  `image` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
  `title` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of ad
-- ----------------------------
INSERT INTO `ad` VALUES ('http://47.110.41.163:8081/ad/ad1.png', '1', '新品上市');
INSERT INTO `ad` VALUES ('http://47.110.41.163:8081/ad/ad2.png', '2', '限时折扣');
INSERT INTO `ad` VALUES ('http://47.110.41.163:8081/ad/ad3.png', '3', '火爆热品');
INSERT INTO `ad` VALUES ('http://47.110.41.163:8081/ad/ad4.png', '4', '精品推荐');

-- ----------------------------
-- Table structure for admin
-- ----------------------------
DROP TABLE IF EXISTS `admin`;
CREATE TABLE `admin`  (
  `aid` int NOT NULL AUTO_INCREMENT COMMENT '用户id',
  `username` varchar(10) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '用户名',
  `password` varchar(10) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '用户密码',
  `security_question` text CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '密保问题',
  `security_answer` text CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '密保答题',
  PRIMARY KEY (`aid`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 3 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = COMPACT;

-- ----------------------------
-- Records of admin
-- ----------------------------
INSERT INTO `admin` VALUES (1, 'admin', '1234567', '天王盖地虎', '宝塔镇河妖');
INSERT INTO `admin` VALUES (2, 'admin2', '666666', '忘记密码了', '天王盖地虎');

-- ----------------------------
-- Table structure for category
-- ----------------------------
DROP TABLE IF EXISTS `category`;
CREATE TABLE `category`  (
  `cid` int NOT NULL AUTO_INCREMENT COMMENT '菜品种类编号',
  `kind_name` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '菜品种类名',
  PRIMARY KEY (`cid`) USING BTREE,
  INDEX `kind_name`(`kind_name` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 9 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = COMPACT;

-- ----------------------------
-- Records of category
-- ----------------------------
INSERT INTO `category` VALUES (3, '凉菜');
INSERT INTO `category` VALUES (5, '小吃');
INSERT INTO `category` VALUES (8, '早餐');
INSERT INTO `category` VALUES (4, '汤羹');
INSERT INTO `category` VALUES (2, '热菜');
INSERT INTO `category` VALUES (1, '特色菜');
INSERT INTO `category` VALUES (6, '饮品');

-- ----------------------------
-- Table structure for comment
-- ----------------------------
DROP TABLE IF EXISTS `comment`;
CREATE TABLE `comment`  (
  `comment_id` int NOT NULL AUTO_INCREMENT COMMENT '评论编号',
  `order_id` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '订单编号',
  `openid` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '用户openid',
  `nickname` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '用户名',
  `comment` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '评论内容',
  `table_id` int NOT NULL COMMENT '餐桌编号',
  `score` int NOT NULL COMMENT '评分',
  `createtime` datetime NOT NULL COMMENT '评论时间',
  PRIMARY KEY (`comment_id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 11 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = COMPACT;

-- ----------------------------
-- Records of comment
-- ----------------------------
INSERT INTO `comment` VALUES (1, 'edc8dcaae8654904bc8cb7bf4a77c617', 'o_DQK7kVbudR0ULw_HUbk1smiFrM', '生生', '鸡爪很香，电视剧啊合肥市，啥时候，的哈市，打哈集合', 1, 5, '2025-05-08 11:35:04');
INSERT INTO `comment` VALUES (2, 'da34aa6692334dd1a174bc15d1ee818c', 'o_DQK7kVbudR0ULw_HUbk1smiFrM', '生生', '鸡爪不好吃，我屋亲打哈进去结算单时间的话 记得', 1, 5, '2025-05-03 11:35:12');
INSERT INTO `comment` VALUES (3, 'ff74b6bfa963452da9dc6d091c8c552e', 'o_DQK7kVbudR0ULw_HUbk1smiFrM', '生生', 'fsff打哈暗红色的，点击爱好，大家好就', 1, 5, '2025-05-06 11:35:17');
INSERT INTO `comment` VALUES (4, '21', 'o_DQK7kVbudR0ULw_HUbk1smiFrM', '生生', 'vv，卡进度好的，档卡户，阿昆达 ，卡点按季度', 1, 5, '2025-05-05 11:35:21');
INSERT INTO `comment` VALUES (5, '22', 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 'dulewe', '和嘀嘀咕咕的关系', 2, 5, '2025-05-21 11:35:26');
INSERT INTO `comment` VALUES (6, '88', 'o_DQK7kVbudR0ULw_HUbk1smiFrM', '小童', '好吃！', 1, 5, '2025-05-11 11:35:30');
INSERT INTO `comment` VALUES (7, '96', 'o_DQK7kVbudR0ULw_HUbk1smiFrM', '小童呀', '客家话客家话空间', 1, 5, '2025-05-14 11:35:33');
INSERT INTO `comment` VALUES (8, '97', 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 'dulzor', '好吃', 5, 5, '2025-05-02 11:35:37');
INSERT INTO `comment` VALUES (9, '2', 'o_DQK7kVbudR0ULw_HUbk1smiFrM', '小童呀', '好吃', 2, 5, '2025-05-07 11:35:40');
INSERT INTO `comment` VALUES (10, '13', 'o_DQK7kVbudR0ULw_HUbk1smiFrM', '小童呀', '好吃', 3, 5, '2025-07-02 01:30:41');

-- ----------------------------
-- Table structure for coupon
-- ----------------------------
DROP TABLE IF EXISTS `coupon`;
CREATE TABLE `coupon`  (
  `id` int NOT NULL,
  `cname` varchar(100) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL,
  `cvalue` int NULL DEFAULT NULL,
  `ccondition` int NULL DEFAULT NULL,
  `startTime` date NULL DEFAULT NULL,
  `endTime` date NULL DEFAULT NULL,
  `status` varchar(20) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = COMPACT;

-- ----------------------------
-- Records of coupon
-- ----------------------------
INSERT INTO `coupon` VALUES (1, '国宾臻享礼券', 1000, 5000, '2025-05-28', '2025-07-18', 'available');
INSERT INTO `coupon` VALUES (2, '宸光礼遇券', 500, 2000, '2025-05-28', '2025-07-18', 'available');
INSERT INTO `coupon` VALUES (3, '御庭雅叙惠券', 200, 1000, '2025-05-28', '2025-07-18', 'available');
INSERT INTO `coupon` VALUES (4, '华筵盛礼尊享券', 100, 500, '2025-05-14', '2025-07-18', 'available');
INSERT INTO `coupon` VALUES (5, '礼遇东方·尊享卡', 100, 400, '2025-05-14', '2025-07-18', 'available');
INSERT INTO `coupon` VALUES (6, '冬韵宸居·暖逸礼券', 1000, 10000, '2025-05-14', '2025-07-18', 'available');
INSERT INTO `coupon` VALUES (7, '和春雅集·臻享惠券', 2000, 10000, '2025-06-24', '2025-07-18', 'available');
INSERT INTO `coupon` VALUES (8, '四季华章·国宾礼遇券', 1888, 8888, '2025-06-24', '2025-07-18', 'available');
INSERT INTO `coupon` VALUES (9, '金秋华宴·御飨礼券', 1888, 9888, '2025-06-24', '2025-07-18', 'available');
INSERT INTO `coupon` VALUES (10, '逸境风华尊享券', 88888, 888888, '2025-06-24', '2025-07-18', 'available');

-- ----------------------------
-- Table structure for customer
-- ----------------------------
DROP TABLE IF EXISTS `customer`;
CREATE TABLE `customer`  (
  `openid` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '顾客的openid作为主键',
  `nickname` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '顾客昵称',
  `phone_number` varchar(11) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '顾客手机号',
  `avatar_url` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '顾客头像地址',
  `money` double(11, 2) NOT NULL COMMENT '顾客钱包余额',
  `points` int NULL DEFAULT NULL COMMENT '顾客积分',
  PRIMARY KEY (`openid`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = COMPACT;

-- ----------------------------
-- Records of customer
-- ----------------------------
INSERT INTO `customer` VALUES ('ovoVCvjhS9vuBU0PGn37-m7PpGp0', '昏头了', '114514', 'https://thirdwx.qlogo.cn/mmopen/vi_32/ctkTfSXDYp8v1lyibPDNzym7ZOyGCkuUtibiaCQyIf4IJLYUib3PH1TxlxrGkjhma5YMLtDQK7IPVmdwsLoo5vbhXDrsgo8dDSgcicK33vPsQYlo/132', 99999999.00, 0);
INSERT INTO `customer` VALUES ('o_DQK7kVbudR0ULw_HUbk1smiFrM', '上善若水', '114514', 'https://thirdwx.qlogo.cn/mmopen/vi_32/Q0j4TwGTfTJE77Bdcg1hR2AcWRKJKic6shzWic6SdgYDKIRq42zILIndmPRUsLPdRyIbXI3xMSESymBCeZAV2CnA/132', 99984721.00, 100000);
INSERT INTO `customer` VALUES ('o_DQK7lCu3Vpj3pWHNx1K5rLcj4k', '微信用户', '114514', 'https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132', 235.00, 2460);
INSERT INTO `customer` VALUES ('o_DQK7mjiqwvx5Vb_HI1AvGZo_2w', '微信用户', '114514', 'https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132', 99996972.00, 100000);
INSERT INTO `customer` VALUES ('o_DQK7s_eBhUrUj6T2GXIdV9nJyc', '微信用户', '114514', 'https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132', 99991371.00, 100000);
INSERT INTO `customer` VALUES ('undefined', '诶嘿嘿嘿', '114514', 'https://thirdwx.qlogo.cn/mmopen/vi_32/DJ7AIn92d3pqc7H8XyvkqceUwFBJtUV32yHYKksbAtv82wXZVtxUHoRJZRxbsibngXwZMib6oiaKDSBZr6UGIOKQs6WZwialUcUAJakRFlkZicaE/132', 22134.00, 2866);

-- ----------------------------
-- Table structure for detail
-- ----------------------------
DROP TABLE IF EXISTS `detail`;
CREATE TABLE `detail`  (
  `did` int NOT NULL AUTO_INCREMENT COMMENT '订单详细表编号',
  `order_id` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '订单编号',
  `food_name` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '餐品名称',
  `food_quantity` int NOT NULL COMMENT '餐品数量',
  `price` int NOT NULL COMMENT '餐品单价',
  `food_icon` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '餐品图标',
  PRIMARY KEY (`did`) USING BTREE,
  INDEX `订单编号`(`order_id` ASC) USING BTREE,
  INDEX `餐品编号`(`food_name` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 403 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = COMPACT;

-- ----------------------------
-- Records of detail
-- ----------------------------
INSERT INTO `detail` VALUES (275, '18005e912a7244468650a5eddf511921', '花雕熟醉蟹', 1, 599, 'http://47.110.41.163:8081/images/f7.jpg');
INSERT INTO `detail` VALUES (276, '18005e912a7244468650a5eddf511921', '南京古法手工盐水鸭', 1, 168, 'http://47.110.41.163:8081/images/f9.jpg');
INSERT INTO `detail` VALUES (277, '18005e912a7244468650a5eddf511921', '榛子鸭肝酱伴葱油饼', 1, 98, 'http://47.110.41.163:8081/images/f2.jpg');
INSERT INTO `detail` VALUES (278, '18005e912a7244468650a5eddf511921', '鹤顶红茶(柠檬冰萃）', 1, 20, 'http://47.110.41.163:8081/images/drink1.jpg');
INSERT INTO `detail` VALUES (279, '18005e912a7244468650a5eddf511921', '山院酱汁黄蚬', 1, 128, 'http://47.110.41.163:8081/images/f3.jpg');
INSERT INTO `detail` VALUES (280, 'a04e8a5653184495be1837e6378cb0b7', '榛子鸭肝酱伴葱油饼', 1, 98, 'http://47.110.41.163:8081/images/f2.jpg');
INSERT INTO `detail` VALUES (281, 'a04e8a5653184495be1837e6378cb0b7', '爽脆白云猪脚', 1, 68, 'http://47.110.41.163:8081/images/f15.jpg');
INSERT INTO `detail` VALUES (282, 'a04e8a5653184495be1837e6378cb0b7', '潮式膏蟹', 6, 688, 'http://47.110.41.163:8081/images/f13.jpg');
INSERT INTO `detail` VALUES (283, 'a04e8a5653184495be1837e6378cb0b7', '黑豚肉叉烧', 2, 88, 'http://47.110.41.163:8081/images/f10.jpg');
INSERT INTO `detail` VALUES (284, 'a04e8a5653184495be1837e6378cb0b7', '陈皮青柠小牛肉', 4, 128, 'http://47.110.41.163:8081/images/f8.jpg');
INSERT INTO `detail` VALUES (285, 'a04e8a5653184495be1837e6378cb0b7', '花胶手拆鳕鱼羹', 4, 888, 'http://47.110.41.163:8081/images/f19.jpg');
INSERT INTO `detail` VALUES (286, 'a04e8a5653184495be1837e6378cb0b7', '石斛瑶柱炖响螺', 3, 98, 'http://47.110.41.163:8081/images/f6.jpg');
INSERT INTO `detail` VALUES (287, 'b54867594e784d96938cc5c1dff94d95', '花雕熟醉蟹', 1, 599, 'http://47.110.41.163:8081/images/f7.jpg');
INSERT INTO `detail` VALUES (288, 'b54867594e784d96938cc5c1dff94d95', '榛子鸭肝酱伴葱油饼', 1, 98, 'http://47.110.41.163:8081/images/f2.jpg');
INSERT INTO `detail` VALUES (289, 'b54867594e784d96938cc5c1dff94d95', '潮式膏蟹', 1, 688, 'http://47.110.41.163:8081/images/f13.jpg');
INSERT INTO `detail` VALUES (290, 'b54867594e784d96938cc5c1dff94d95', '爽脆白云猪脚', 1, 68, 'http://47.110.41.163:8081/images/f15.jpg');
INSERT INTO `detail` VALUES (291, 'b54867594e784d96938cc5c1dff94d95', '關老爺红杏冰茶', 1, 15, 'http://47.110.41.163:8081/images/drink3.jpg');
INSERT INTO `detail` VALUES (292, 'b54867594e784d96938cc5c1dff94d95', '山院酱汁黄蚬', 1, 128, 'http://47.110.41.163:8081/images/f3.jpg');
INSERT INTO `detail` VALUES (293, 'b54867594e784d96938cc5c1dff94d95', '羊肚菌毛豆烧豆腐', 1, 168, 'http://47.110.41.163:8081/images/f4.jpg');
INSERT INTO `detail` VALUES (294, 'b54867594e784d96938cc5c1dff94d95', '陈皮青柠小牛肉', 1, 128, 'http://47.110.41.163:8081/images/f8.jpg');
INSERT INTO `detail` VALUES (295, 'b54867594e784d96938cc5c1dff94d95', '顺德拆鱼羹', 1, 198, 'http://47.110.41.163:8081/images/f12.jpg');
INSERT INTO `detail` VALUES (296, '3dd3e08d220f41d8bd26b32d964b781d', '爽脆白云猪脚', 1, 68, 'http://47.110.41.163:8081/images/f15.jpg');
INSERT INTO `detail` VALUES (297, '3dd3e08d220f41d8bd26b32d964b781d', '潮式膏蟹', 1, 688, 'http://47.110.41.163:8081/images/f13.jpg');
INSERT INTO `detail` VALUES (298, '3dd3e08d220f41d8bd26b32d964b781d', '顺德拆鱼羹', 1, 198, 'http://47.110.41.163:8081/images/f12.jpg');
INSERT INTO `detail` VALUES (299, '3dd3e08d220f41d8bd26b32d964b781d', '蜜汁小番茄', 1, 48, 'http://47.110.41.163:8081/images/f16.jpg');
INSERT INTO `detail` VALUES (300, '3dd3e08d220f41d8bd26b32d964b781d', '樱桃鹅肝', 1, 188, 'http://47.110.41.163:8081/images/f17.jpg');
INSERT INTO `detail` VALUES (301, '3dd3e08d220f41d8bd26b32d964b781d', '花胶手拆鳕鱼羹', 1, 888, 'http://47.110.41.163:8081/images/f19.jpg');
INSERT INTO `detail` VALUES (302, 'edc8dcaae8654904bc8cb7bf4a77c617', '石斛瑶柱炖响螺', 1, 98, 'http://47.110.41.163:8081/images/f6.jpg');
INSERT INTO `detail` VALUES (303, 'edc8dcaae8654904bc8cb7bf4a77c617', '花胶手拆鳕鱼羹', 1, 888, 'http://47.110.41.163:8081/images/f19.jpg');
INSERT INTO `detail` VALUES (304, 'edc8dcaae8654904bc8cb7bf4a77c617', '川味辣子鸡波士顿龙虾', 1, 568, 'http://47.110.41.163:8081/images/f5.jpg');
INSERT INTO `detail` VALUES (305, 'edc8dcaae8654904bc8cb7bf4a77c617', '山院鲍鱼红烧肉', 1, 888, 'http://47.110.41.163:8081/images/f1.jpg');
INSERT INTO `detail` VALUES (306, 'edc8dcaae8654904bc8cb7bf4a77c617', '山院酱汁黄蚬', 1, 128, 'http://47.110.41.163:8081/images/f3.jpg');
INSERT INTO `detail` VALUES (307, 'edc8dcaae8654904bc8cb7bf4a77c617', '羊肚菌毛豆烧豆腐', 1, 168, 'http://47.110.41.163:8081/images/f4.jpg');
INSERT INTO `detail` VALUES (308, 'edc8dcaae8654904bc8cb7bf4a77c617', '陈皮青柠小牛肉', 1, 128, 'http://47.110.41.163:8081/images/f8.jpg');
INSERT INTO `detail` VALUES (309, 'edc8dcaae8654904bc8cb7bf4a77c617', '顺德拆鱼羹', 2, 198, 'http://47.110.41.163:8081/images/f12.jpg');
INSERT INTO `detail` VALUES (310, 'edc8dcaae8654904bc8cb7bf4a77c617', '牛奶桃胶', 1, 48, 'http://47.110.41.163:8081/images/f21.jpg');
INSERT INTO `detail` VALUES (311, 'edc8dcaae8654904bc8cb7bf4a77c617', '樱桃鹅肝', 1, 188, 'http://47.110.41.163:8081/images/f17.jpg');
INSERT INTO `detail` VALUES (312, 'da34aa6692334dd1a174bc15d1ee818c', '榛子鸭肝酱伴葱油饼', 3, 98, 'http://47.110.41.163:8081/images/f2.jpg');
INSERT INTO `detail` VALUES (313, 'da34aa6692334dd1a174bc15d1ee818c', '潮式膏蟹', 2, 688, 'http://47.110.41.163:8081/images/f13.jpg');
INSERT INTO `detail` VALUES (314, 'da34aa6692334dd1a174bc15d1ee818c', '花雕熟醉蟹', 1, 599, 'http://47.110.41.163:8081/images/f7.jpg');
INSERT INTO `detail` VALUES (315, 'da34aa6692334dd1a174bc15d1ee818c', '南京古法手工盐水鸭', 1, 168, 'http://47.110.41.163:8081/images/f9.jpg');
INSERT INTO `detail` VALUES (316, 'da34aa6692334dd1a174bc15d1ee818c', '山院鲍鱼红烧肉', 1, 888, 'http://47.110.41.163:8081/images/f1.jpg');
INSERT INTO `detail` VALUES (317, 'da34aa6692334dd1a174bc15d1ee818c', '山院酱汁黄蚬', 1, 128, 'http://47.110.41.163:8081/images/f3.jpg');
INSERT INTO `detail` VALUES (318, 'da34aa6692334dd1a174bc15d1ee818c', '羊肚菌毛豆烧豆腐', 1, 168, 'http://47.110.41.163:8081/images/f4.jpg');
INSERT INTO `detail` VALUES (319, 'da34aa6692334dd1a174bc15d1ee818c', '黑豚肉叉烧', 1, 88, 'http://47.110.41.163:8081/images/f10.jpg');
INSERT INTO `detail` VALUES (320, 'da34aa6692334dd1a174bc15d1ee818c', '鹤顶红茶(柠檬冰萃）', 1, 20, 'http://47.110.41.163:8081/images/drink1.jpg');
INSERT INTO `detail` VALUES (321, 'da34aa6692334dd1a174bc15d1ee818c', '版纳溏心桃胶-临沧滇红', 1, 18, 'http://47.110.41.163:8081/images/drink2.jpg');
INSERT INTO `detail` VALUES (322, '71d5f8938f45429a9090933d37df4d1e', '山院鲍鱼红烧肉', 1, 888, 'http://47.110.41.163:8081/images/f1.jpg');
INSERT INTO `detail` VALUES (323, '71d5f8938f45429a9090933d37df4d1e', '羊肚菌毛豆烧豆腐', 1, 168, 'http://47.110.41.163:8081/images/f4.jpg');
INSERT INTO `detail` VALUES (324, '71d5f8938f45429a9090933d37df4d1e', '山院酱汁黄蚬', 1, 128, 'http://47.110.41.163:8081/images/f3.jpg');
INSERT INTO `detail` VALUES (325, '71d5f8938f45429a9090933d37df4d1e', '黑豚肉叉烧', 1, 88, 'http://47.110.41.163:8081/images/f10.jpg');
INSERT INTO `detail` VALUES (326, '71d5f8938f45429a9090933d37df4d1e', '蜜汁小番茄', 1, 48, 'http://47.110.41.163:8081/images/f16.jpg');
INSERT INTO `detail` VALUES (327, '71d5f8938f45429a9090933d37df4d1e', '南京古法手工盐水鸭', 1, 168, 'http://47.110.41.163:8081/images/f9.jpg');
INSERT INTO `detail` VALUES (328, '71d5f8938f45429a9090933d37df4d1e', '版纳溏心桃胶•岩韵大红袍', 1, 25, 'http://47.110.41.163:8081/images/drink4.jpg');
INSERT INTO `detail` VALUES (329, 'a4c9c743865f42c5be7102f34b63310d', '川味辣子鸡波士顿龙虾', 1, 568, 'http://47.110.41.163:8081/images/f5.jpg');
INSERT INTO `detail` VALUES (330, 'a4c9c743865f42c5be7102f34b63310d', '花胶手拆鳕鱼羹', 1, 888, 'http://47.110.41.163:8081/images/f19.jpg');
INSERT INTO `detail` VALUES (331, 'a4c9c743865f42c5be7102f34b63310d', '顺德拆鱼羹', 1, 198, 'http://47.110.41.163:8081/images/f12.jpg');
INSERT INTO `detail` VALUES (332, 'a4c9c743865f42c5be7102f34b63310d', '山院酱汁黄蚬', 1, 128, 'http://47.110.41.163:8081/images/f3.jpg');
INSERT INTO `detail` VALUES (333, 'a4c9c743865f42c5be7102f34b63310d', '黑豚肉叉烧', 1, 88, 'http://47.110.41.163:8081/images/f10.jpg');
INSERT INTO `detail` VALUES (334, 'a4c9c743865f42c5be7102f34b63310d', '吊烧文昌鸡', 1, 198, 'http://47.110.41.163:8081/images/f11.jpg');
INSERT INTO `detail` VALUES (335, 'a4c9c743865f42c5be7102f34b63310d', '芦笋百合炒银杏', 1, 48, 'http://47.110.41.163:8081/images/f18.jpg');
INSERT INTO `detail` VALUES (336, 'a4c9c743865f42c5be7102f34b63310d', '蜜汁小番茄', 1, 48, 'http://47.110.41.163:8081/images/f16.jpg');
INSERT INTO `detail` VALUES (337, 'a4c9c743865f42c5be7102f34b63310d', '牛奶桃胶', 1, 48, 'http://47.110.41.163:8081/images/f21.jpg');
INSERT INTO `detail` VALUES (338, 'a4c9c743865f42c5be7102f34b63310d', '南京古法手工盐水鸭', 1, 168, 'http://47.110.41.163:8081/images/f9.jpg');
INSERT INTO `detail` VALUES (339, 'a4c9c743865f42c5be7102f34b63310d', '爽脆白云猪脚', 1, 68, 'http://47.110.41.163:8081/images/f15.jpg');
INSERT INTO `detail` VALUES (340, 'a4c9c743865f42c5be7102f34b63310d', '版纳溏心桃胶-临沧滇红', 1, 18, 'http://47.110.41.163:8081/images/drink2.jpg');
INSERT INTO `detail` VALUES (341, 'd0199cf9a3f84151b393aeb1a5b1fda9', '南京古法手工盐水鸭', 3, 168, 'http://47.110.41.163:8081/images/f9.jpg');
INSERT INTO `detail` VALUES (342, 'd0199cf9a3f84151b393aeb1a5b1fda9', '榛子鸭肝酱伴葱油饼', -1, 98, 'http://47.110.41.163:8081/images/f2.jpg');
INSERT INTO `detail` VALUES (343, 'd0199cf9a3f84151b393aeb1a5b1fda9', '爽脆白云猪脚', 1, 68, 'http://47.110.41.163:8081/images/f15.jpg');
INSERT INTO `detail` VALUES (344, 'd0199cf9a3f84151b393aeb1a5b1fda9', '羊肚菌毛豆烧豆腐', 1, 168, 'http://47.110.41.163:8081/images/f4.jpg');
INSERT INTO `detail` VALUES (345, 'd0199cf9a3f84151b393aeb1a5b1fda9', '陈皮青柠小牛肉', 1, 128, 'http://47.110.41.163:8081/images/f8.jpg');
INSERT INTO `detail` VALUES (346, 'd0199cf9a3f84151b393aeb1a5b1fda9', '黑豚肉叉烧', 1, 88, 'http://47.110.41.163:8081/images/f10.jpg');
INSERT INTO `detail` VALUES (347, 'd0199cf9a3f84151b393aeb1a5b1fda9', '山院鲍鱼红烧肉', 1, 888, 'http://47.110.41.163:8081/images/f1.jpg');
INSERT INTO `detail` VALUES (348, 'd0199cf9a3f84151b393aeb1a5b1fda9', '顺德拆鱼羹', 1, 198, 'http://47.110.41.163:8081/images/f12.jpg');
INSERT INTO `detail` VALUES (349, 'd0199cf9a3f84151b393aeb1a5b1fda9', '蜜汁小番茄', 1, 48, 'http://47.110.41.163:8081/images/f16.jpg');
INSERT INTO `detail` VALUES (350, 'd0199cf9a3f84151b393aeb1a5b1fda9', '樱桃鹅肝', 1, 188, 'http://47.110.41.163:8081/images/f17.jpg');
INSERT INTO `detail` VALUES (351, 'd0199cf9a3f84151b393aeb1a5b1fda9', '牛奶桃胶', 1, 48, 'http://47.110.41.163:8081/images/f21.jpg');
INSERT INTO `detail` VALUES (352, 'd0199cf9a3f84151b393aeb1a5b1fda9', '鹤顶红茶(柠檬冰萃）', 1, 20, 'http://47.110.41.163:8081/images/drink1.jpg');
INSERT INTO `detail` VALUES (353, 'd0199cf9a3f84151b393aeb1a5b1fda9', '版纳溏心桃胶-临沧滇红', 1, 18, 'http://47.110.41.163:8081/images/drink2.jpg');
INSERT INTO `detail` VALUES (354, '53a689bf91614613b5ab6ceccbd568f4', '花雕熟醉蟹', 3, 599, 'http://47.110.41.163:8081/images/f7.jpg');
INSERT INTO `detail` VALUES (355, '53a689bf91614613b5ab6ceccbd568f4', '南京古法手工盐水鸭', 2, 168, 'http://47.110.41.163:8081/images/f9.jpg');
INSERT INTO `detail` VALUES (356, '53a689bf91614613b5ab6ceccbd568f4', '榛子鸭肝酱伴葱油饼', 3, 98, 'http://47.110.41.163:8081/images/f2.jpg');
INSERT INTO `detail` VALUES (357, 'cfb363d19ef445cfb6f55fca4256137a', '南京古法手工盐水鸭', 3, 168, 'http://47.110.41.163:8081/images/f9.jpg');
INSERT INTO `detail` VALUES (358, 'cfb363d19ef445cfb6f55fca4256137a', '榛子鸭肝酱伴葱油饼', 2, 98, 'http://47.110.41.163:8081/images/f2.jpg');
INSERT INTO `detail` VALUES (359, '21d0eae1dd244eb89a2ab3f166966b96', '南京古法手工盐水鸭', 1, 168, 'http://47.110.41.163:8081/images/f9.jpg');
INSERT INTO `detail` VALUES (360, '21d0eae1dd244eb89a2ab3f166966b96', '榛子鸭肝酱伴葱油饼', 1, 98, 'http://47.110.41.163:8081/images/f2.jpg');
INSERT INTO `detail` VALUES (361, '21d0eae1dd244eb89a2ab3f166966b96', '潮式膏蟹', 1, 688, 'http://47.110.41.163:8081/images/f13.jpg');
INSERT INTO `detail` VALUES (362, '21d0eae1dd244eb89a2ab3f166966b96', '石斛瑶柱炖响螺', 1, 98, 'http://47.110.41.163:8081/images/f6.jpg');
INSERT INTO `detail` VALUES (363, '21d0eae1dd244eb89a2ab3f166966b96', '川味辣子鸡波士顿龙虾', 1, 568, 'http://47.110.41.163:8081/images/f5.jpg');
INSERT INTO `detail` VALUES (364, '21d0eae1dd244eb89a2ab3f166966b96', '山院鲍鱼红烧肉', 1, 888, 'http://47.110.41.163:8081/images/f1.jpg');
INSERT INTO `detail` VALUES (365, '21d0eae1dd244eb89a2ab3f166966b96', '山院酱汁黄蚬', 1, 128, 'http://47.110.41.163:8081/images/f3.jpg');
INSERT INTO `detail` VALUES (366, '21d0eae1dd244eb89a2ab3f166966b96', '黑豚肉叉烧', 1, 88, 'http://47.110.41.163:8081/images/f10.jpg');
INSERT INTO `detail` VALUES (367, '21d0eae1dd244eb89a2ab3f166966b96', '陈皮青柠小牛肉', 1, 128, 'http://47.110.41.163:8081/images/f8.jpg');
INSERT INTO `detail` VALUES (368, 'ff74b6bfa963452da9dc6d091c8c552e', '羊肚菌毛豆烧豆腐', 1, 168, 'http://47.110.41.163:8081/images/f4.jpg');
INSERT INTO `detail` VALUES (369, 'ff74b6bfa963452da9dc6d091c8c552e', '陈皮青柠小牛肉', 1, 128, 'http://47.110.41.163:8081/images/f8.jpg');
INSERT INTO `detail` VALUES (370, 'ff74b6bfa963452da9dc6d091c8c552e', '山院酱汁黄蚬', 1, 128, 'http://47.110.41.163:8081/images/f3.jpg');
INSERT INTO `detail` VALUES (371, 'ff74b6bfa963452da9dc6d091c8c552e', '山院鲍鱼红烧肉', 1, 888, 'http://47.110.41.163:8081/images/f1.jpg');
INSERT INTO `detail` VALUES (372, 'ff74b6bfa963452da9dc6d091c8c552e', '黑豚肉叉烧', 1, 88, 'http://47.110.41.163:8081/images/f10.jpg');
INSERT INTO `detail` VALUES (373, '9cbf5699bf4f43b69d3f11d119819507', '榛子鸭肝酱伴葱油饼', 1, 98, 'http://47.110.41.163:8081/images/f2.jpg');
INSERT INTO `detail` VALUES (374, '9cbf5699bf4f43b69d3f11d119819507', '潮式膏蟹', 1, 688, 'http://47.110.41.163:8081/images/f13.jpg');
INSERT INTO `detail` VALUES (375, '9cbf5699bf4f43b69d3f11d119819507', '爽脆白云猪脚', 1, 68, 'http://47.110.41.163:8081/images/f15.jpg');
INSERT INTO `detail` VALUES (376, '9cbf5699bf4f43b69d3f11d119819507', '山院酱汁黄蚬', 1, 128, 'http://47.110.41.163:8081/images/f3.jpg');
INSERT INTO `detail` VALUES (377, '9cbf5699bf4f43b69d3f11d119819507', '羊肚菌毛豆烧豆腐', 1, 168, 'http://47.110.41.163:8081/images/f4.jpg');
INSERT INTO `detail` VALUES (378, '9cbf5699bf4f43b69d3f11d119819507', '陈皮青柠小牛肉', 1, 128, 'http://47.110.41.163:8081/images/f8.jpg');
INSERT INTO `detail` VALUES (379, 'aca72136af9c46e6a798e99e04de49c0', '南京古法手工盐水鸭', 1, 168, 'http://47.110.41.163:8081/images/f9.jpg');
INSERT INTO `detail` VALUES (380, 'aca72136af9c46e6a798e99e04de49c0', '榛子鸭肝酱伴葱油饼', 1, 98, 'http://47.110.41.163:8081/images/f2.jpg');
INSERT INTO `detail` VALUES (381, 'aca72136af9c46e6a798e99e04de49c0', '顺德拆鱼羹', 1, 198, 'http://47.110.41.163:8081/images/f12.jpg');
INSERT INTO `detail` VALUES (382, 'aca72136af9c46e6a798e99e04de49c0', '海盐芝士蛋挞', 1, 88, 'http://47.110.41.163:8081/images/f14.jpg');
INSERT INTO `detail` VALUES (383, 'aca72136af9c46e6a798e99e04de49c0', '蜜汁小番茄', 1, 48, 'http://47.110.41.163:8081/images/f16.jpg');
INSERT INTO `detail` VALUES (384, 'aca72136af9c46e6a798e99e04de49c0', '樱桃鹅肝', 1, 188, 'http://47.110.41.163:8081/images/f17.jpg');
INSERT INTO `detail` VALUES (385, 'aca72136af9c46e6a798e99e04de49c0', '石斛瑶柱炖响螺', 1, 98, 'http://47.110.41.163:8081/images/f6.jpg');
INSERT INTO `detail` VALUES (386, 'aca72136af9c46e6a798e99e04de49c0', '羊肚菌毛豆烧豆腐', 1, 168, 'http://47.110.41.163:8081/images/f4.jpg');
INSERT INTO `detail` VALUES (387, 'aca72136af9c46e6a798e99e04de49c0', '陈皮青柠小牛肉', 1, 128, 'http://47.110.41.163:8081/images/f8.jpg');
INSERT INTO `detail` VALUES (388, 'eeac7bb1fdc74a669552dbbb6bdf3307', '南京古法手工盐水鸭', 1, 168, 'http://47.110.41.163:8081/images/f9.jpg');
INSERT INTO `detail` VALUES (389, 'eeac7bb1fdc74a669552dbbb6bdf3307', '榛子鸭肝酱伴葱油饼', 1, 98, 'http://47.110.41.163:8081/images/f2.jpg');
INSERT INTO `detail` VALUES (390, 'eeac7bb1fdc74a669552dbbb6bdf3307', '潮式膏蟹', 2, 688, 'http://47.110.41.163:8081/images/f13.jpg');
INSERT INTO `detail` VALUES (391, 'd086490a100d4edaa2ef246caaac1787', '潮式膏蟹', 1, 688, 'http://47.110.41.163:8081/images/f13.jpg');
INSERT INTO `detail` VALUES (392, 'd086490a100d4edaa2ef246caaac1787', '榛子鸭肝酱伴葱油饼', 1, 98, 'http://47.110.41.163:8081/images/f2.jpg');
INSERT INTO `detail` VALUES (393, 'd086490a100d4edaa2ef246caaac1787', '蜜汁小番茄', 1, 48, 'http://47.110.41.163:8081/images/f16.jpg');
INSERT INTO `detail` VALUES (394, 'd086490a100d4edaa2ef246caaac1787', '樱桃鹅肝', 1, 188, 'http://47.110.41.163:8081/images/f17.jpg');
INSERT INTO `detail` VALUES (395, 'd086490a100d4edaa2ef246caaac1787', '山院鲍鱼红烧肉', 1, 888, 'http://47.110.41.163:8081/images/f1.jpg');
INSERT INTO `detail` VALUES (396, 'd086490a100d4edaa2ef246caaac1787', '羊肚菌毛豆烧豆腐', 1, 168, 'http://47.110.41.163:8081/images/f4.jpg');
INSERT INTO `detail` VALUES (397, 'd086490a100d4edaa2ef246caaac1787', '陈皮青柠小牛肉', 1, 128, 'http://47.110.41.163:8081/images/f8.jpg');
INSERT INTO `detail` VALUES (398, 'd086490a100d4edaa2ef246caaac1787', '山院酱汁黄蚬', 1, 128, 'http://47.110.41.163:8081/images/f3.jpg');
INSERT INTO `detail` VALUES (399, 'd086490a100d4edaa2ef246caaac1787', '吊烧文昌鸡', 1, 198, 'http://47.110.41.163:8081/images/f11.jpg');
INSERT INTO `detail` VALUES (400, 'd086490a100d4edaa2ef246caaac1787', '芦笋百合炒银杏', 1, 48, 'http://47.110.41.163:8081/images/f18.jpg');
INSERT INTO `detail` VALUES (401, 'd086490a100d4edaa2ef246caaac1787', '塔黑椒焗鳕鱼', 1, 288, 'http://47.110.41.163:8081/images/f20.jpg');
INSERT INTO `detail` VALUES (402, 'd086490a100d4edaa2ef246caaac1787', '顺德拆鱼羹', 1, 198, 'http://47.110.41.163:8081/images/f12.jpg');

-- ----------------------------
-- Table structure for food
-- ----------------------------
DROP TABLE IF EXISTS `food`;
CREATE TABLE `food`  (
  `fid` int NOT NULL AUTO_INCREMENT COMMENT '餐品编号',
  `fname` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '餐品名称',
  `fkind` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '餐品种类',
  `price` int NOT NULL COMMENT '餐品价格',
  `intro` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL COMMENT '餐品介绍',
  `storage` int NOT NULL COMMENT '存储量',
  `img_path` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '图片存储路径',
  PRIMARY KEY (`fid`) USING BTREE,
  INDEX `种类名`(`fkind` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 27 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = COMPACT;

-- ----------------------------
-- Records of food
-- ----------------------------
INSERT INTO `food` VALUES (1, '山院鲍鱼红烧肉', '热菜', 888, '鲍鱼Q弹鲜美，红烧肉软糯入味，酱香浓郁，口感层次丰富，回味悠长', 88, 'http://47.110.41.163:8081/images/f1.jpg');
INSERT INTO `food` VALUES (2, '山院酱汁黄蚬', '热菜', 128, '黄蚬肉质鲜嫩，秘制酱汁提鲜，微辣开胃，风味独特。', 144, 'http://47.110.41.163:8081/images/f3.jpg');
INSERT INTO `food` VALUES (3, '羊肚菌毛豆烧豆腐', '热菜', 168, '羊肚菌香气浓郁，豆腐滑嫩，毛豆清甜，素而不淡', 78, 'http://47.110.41.163:8081/images/f4.jpg');
INSERT INTO `food` VALUES (4, '川味辣子鸡波士顿龙虾', '特色菜', 568, '龙虾肉质紧实，辣子鸡麻辣鲜香，川味与海鲜碰撞，风味独特。', 64, 'http://47.110.41.163:8081/images/f5.jpg');
INSERT INTO `food` VALUES (5, '石斛瑶柱炖响螺', '特色菜', 98, '响螺脆嫩，瑶柱鲜甜，石斛清润，汤醇厚滋补，著名演员马建辉推荐。', 69, 'http://47.110.41.163:8081/images/f6.jpg');
INSERT INTO `food` VALUES (6, '花雕熟醉蟹', '凉菜', 599, '蟹黄饱满，花雕酒香浓郁，鲜甜醉人，风味独特。', 27, 'http://47.110.41.163:8081/images/f7.jpg');
INSERT INTO `food` VALUES (7, '陈皮青柠小牛肉', '热菜', 128, '牛肉嫩滑，陈皮回甘，青柠清新，酸甜开胃', 100, 'http://47.110.41.163:8081/images/f8.jpg');
INSERT INTO `food` VALUES (8, '南京古法手工盐水鸭', '凉菜', 168, '鸭肉紧实咸鲜，古法腌制，皮滑肉嫩，地道南京风味。', 50, 'http://47.110.41.163:8081/images/f9.jpg');
INSERT INTO `food` VALUES (9, '榛子鸭肝酱伴葱油饼', '凉菜', 98, '鸭肝酱细腻丝滑，榛子香脆增香，搭配酥脆葱油饼，咸香可口', 10, 'http://47.110.41.163:8081/images/f2.jpg');
INSERT INTO `food` VALUES (10, '黑豚肉叉烧', '热菜', 88, '黑豚肉肥瘦相间，蜜汁香甜，外焦里嫩，入口即化。', 147, 'http://47.110.41.163:8081/images/f10.jpg');
INSERT INTO `food` VALUES (11, '吊烧文昌鸡', '热菜', 198, '昌鸡肉质细嫩，皮脆肉滑，原汁原味，鲜香十足。', 141, 'http://47.110.41.163:8081/images/f11.jpg');
INSERT INTO `food` VALUES (12, '顺德拆鱼羹', '汤羹', 198, '鱼肉细腻无刺，羹汤浓稠鲜美，顺德传统风味', 96, 'http://47.110.41.163:8081/images/f12.jpg');
INSERT INTO `food` VALUES (13, '潮式膏蟹', '凉菜', 688, '膏蟹饱满鲜甜，生腌酱汁入味，冰凉滑嫩，潮汕特色。', 186, 'http://47.110.41.163:8081/images/f13.jpg');
INSERT INTO `food` VALUES (14, '海盐芝士蛋挞', '小吃', 88, '蛋挞酥脆，芝士浓郁，海盐微咸，甜而不腻。', 59, 'http://47.110.41.163:8081/images/f14.jpg');
INSERT INTO `food` VALUES (15, '爽脆白云猪脚', '凉菜', 68, '猪脚Q弹爽脆，冰镇口感，酸辣开胃，广式经典。', 43, 'http://47.110.41.163:8081/images/f15.jpg');
INSERT INTO `food` VALUES (16, '蜜汁小番茄', '小吃', 48, '小番茄去皮爆汁，蜜汁清甜，冰凉爽口，解腻佳品', 80, 'http://47.110.41.163:8081/images/f16.jpg');
INSERT INTO `food` VALUES (17, '樱桃鹅肝', '小吃', 188, '鹅肝绵密醇香，樱桃造型精致，酸甜平衡，入口即化。', 85, 'http://47.110.41.163:8081/images/f17.jpg');
INSERT INTO `food` VALUES (18, '芦笋百合炒银杏', '热菜', 48, '芦笋清脆，百合清甜，银杏微苦，清爽健康。', 46, 'http://47.110.41.163:8081/images/f18.jpg');
INSERT INTO `food` VALUES (19, '塔黑椒焗鳕鱼', '热菜', 288, '鳕鱼肉质细腻，黑椒酱汁辛香浓郁，外焦里嫩，咸鲜微辣，风味独特。', 67, 'http://47.110.41.163:8081/images/f20.jpg');
INSERT INTO `food` VALUES (20, '牛奶桃胶', '小吃', 48, '桃胶软滑Q弹，牛奶香浓顺滑，清甜滋润，养颜美容，适合餐后甜品。', 60, 'http://47.110.41.163:8081/images/f21.jpg');
INSERT INTO `food` VALUES (21, '杨枝甘露', '小吃', 68, '芒果香甜，西柚微酸，西米Q弹，椰奶香滑，冰凉爽口，经典港式甜品。', 22, 'http://47.110.41.163:8081/images/f22.jpg');
INSERT INTO `food` VALUES (22, '花胶手拆鳕鱼羹', '特色菜', 888, '花胶软糯胶质丰富，鳕鱼肉细嫩鲜甜，羹汤浓稠醇厚，滋补养颜，暖胃暖心。', 59, 'http://47.110.41.163:8081/images/f19.jpg');
INSERT INTO `food` VALUES (23, '鹤顶红茶(柠檬冰萃）', '饮品', 20, '来自云南临沧优质茶产区种植、深烘的鹤顶红茶，加入鲜青柠暴捶\n出香，手摇10+次混合茶汤自带的热带水果香气，甘甜沁爽，茶香绵长', 21, 'http://47.110.41.163:8081/images/drink1.jpg');
INSERT INTO `food` VALUES (24, '版纳溏心桃胶-临沧滇红', '饮品', 18, '来自云南临沧产区的深烘滇红，经300s高温锅煮，不停地手工搅动，让茶叶释放足量熟果香气，与醇厚Milk冰博克交融，再加入整颗大块云南版纳溏心桃胶，每日现煮，软糯丝滑，升华整杯口感', 60, 'http://47.110.41.163:8081/images/drink2.jpg');
INSERT INTO `food` VALUES (25, '關老爺红杏冰茶', '饮品', 15, ' 一杯含一整颗红杏，杏汁杏茸杏脯 呈现立体红杏甜酸滋味。冲入黄金比例九窨莱莉茶汤，花果香交织，衬得杏更甜、茶更香，沁启春夏！', 10, 'http://47.110.41.163:8081/images/drink3.jpg');
INSERT INTO `food` VALUES (26, '版纳溏心桃胶•岩韵大红袍', '饮品', 25, '来自武夷山产区岩洞生长的大红袍，经300s高温锅煮，不停地手\n工搅动，让茶叶释放足量熟果香气，，与醇厚Milk?冰博克交融，再加入整颗大块云南版纳溏心桃胶，每日现煮，软糯丝滑，升华整杯口\n感。', 30, 'http://47.110.41.163:8081/images/drink4.jpg');

-- ----------------------------
-- Table structure for mycoupon
-- ----------------------------
DROP TABLE IF EXISTS `mycoupon`;
CREATE TABLE `mycoupon`  (
  `id` int NOT NULL AUTO_INCREMENT,
  `openid` varchar(100) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL,
  `couid` int NOT NULL,
  `status` varchar(20) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL,
  `collTime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `useTime` datetime NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 49 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = COMPACT;

-- ----------------------------
-- Records of mycoupon
-- ----------------------------
INSERT INTO `mycoupon` VALUES (16, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 1, 'available', '2025-07-02 00:46:01', NULL);
INSERT INTO `mycoupon` VALUES (17, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 5, 'available', '2025-07-02 02:07:24', NULL);
INSERT INTO `mycoupon` VALUES (18, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 4, 'available', '2025-07-02 02:07:26', NULL);
INSERT INTO `mycoupon` VALUES (19, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 3, 'used', '2025-07-02 02:07:27', '2025-07-02 02:08:01');
INSERT INTO `mycoupon` VALUES (20, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 2, 'available', '2025-07-02 02:07:29', NULL);
INSERT INTO `mycoupon` VALUES (21, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 1, 'available', '2025-07-02 02:07:30', NULL);
INSERT INTO `mycoupon` VALUES (22, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 6, 'available', '2025-07-02 02:07:31', NULL);
INSERT INTO `mycoupon` VALUES (23, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 10, 'available', '2025-07-02 02:07:33', NULL);
INSERT INTO `mycoupon` VALUES (24, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 1, 'available', '2025-07-02 02:11:59', NULL);
INSERT INTO `mycoupon` VALUES (25, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 2, 'available', '2025-07-02 02:12:00', NULL);
INSERT INTO `mycoupon` VALUES (26, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 3, 'available', '2025-07-02 02:12:02', NULL);
INSERT INTO `mycoupon` VALUES (27, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 4, 'used', '2025-07-02 02:12:03', '2025-07-02 02:13:46');
INSERT INTO `mycoupon` VALUES (28, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 5, 'used', '2025-07-02 02:12:05', '2025-07-02 02:13:02');
INSERT INTO `mycoupon` VALUES (29, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 7, 'available', '2025-07-02 02:12:08', NULL);
INSERT INTO `mycoupon` VALUES (30, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 8, 'available', '2025-07-02 02:12:10', NULL);
INSERT INTO `mycoupon` VALUES (31, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 10, 'available', '2025-07-02 02:12:11', NULL);
INSERT INTO `mycoupon` VALUES (32, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 9, 'available', '2025-07-02 02:12:14', NULL);
INSERT INTO `mycoupon` VALUES (33, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 1, 'available', '2025-07-02 02:19:36', NULL);
INSERT INTO `mycoupon` VALUES (34, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 2, 'available', '2025-07-02 02:19:39', NULL);
INSERT INTO `mycoupon` VALUES (35, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 3, 'available', '2025-07-02 02:19:41', NULL);
INSERT INTO `mycoupon` VALUES (36, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 4, 'used', '2025-07-02 02:19:42', '2025-07-02 02:20:30');
INSERT INTO `mycoupon` VALUES (37, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 5, 'available', '2025-07-02 02:19:44', NULL);
INSERT INTO `mycoupon` VALUES (38, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 6, 'available', '2025-07-02 02:19:46', NULL);
INSERT INTO `mycoupon` VALUES (39, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 7, 'available', '2025-07-02 02:19:49', NULL);
INSERT INTO `mycoupon` VALUES (40, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 8, 'available', '2025-07-02 02:19:51', NULL);
INSERT INTO `mycoupon` VALUES (41, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 9, 'available', '2025-07-02 02:19:53', NULL);
INSERT INTO `mycoupon` VALUES (42, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 10, 'available', '2025-07-02 02:19:54', NULL);
INSERT INTO `mycoupon` VALUES (43, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 9, 'available', '2025-07-02 05:32:44', NULL);
INSERT INTO `mycoupon` VALUES (44, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 8, 'available', '2025-07-02 05:32:46', NULL);
INSERT INTO `mycoupon` VALUES (45, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 7, 'available', '2025-07-02 05:32:47', NULL);
INSERT INTO `mycoupon` VALUES (46, 'undefined', 1, 'available', '2025-07-02 05:46:25', NULL);
INSERT INTO `mycoupon` VALUES (47, 'undefined', 2, 'available', '2025-07-02 05:46:33', NULL);
INSERT INTO `mycoupon` VALUES (48, 'undefined', 3, 'used', '2025-07-02 05:48:46', '2025-07-02 05:54:08');

-- ----------------------------
-- Table structure for orders
-- ----------------------------
DROP TABLE IF EXISTS `orders`;
CREATE TABLE `orders`  (
  `oid` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '订单编号',
  `table_id` int NOT NULL COMMENT '餐桌编号',
  `create_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '创建时间',
  `total_price` int NOT NULL COMMENT '总价格',
  `openid` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '用户的openid',
  `eat_number` int NOT NULL COMMENT '用餐人数',
  `remark` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL COMMENT '备注',
  `status` int NOT NULL COMMENT '订单状态：1-待上餐；2-已取消；3-待评价；4-已完成',
  `payway` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '支付方式',
  PRIMARY KEY (`oid`) USING BTREE,
  INDEX `餐桌编号`(`table_id` ASC) USING BTREE,
  INDEX `用户openid`(`openid` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 138 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = COMPACT;

-- ----------------------------
-- Records of orders
-- ----------------------------
INSERT INTO `orders` VALUES ('18005e912a7244468650a5eddf511921', 2, '2025-07-02 02:25:40', 1013, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 8, '多来点', 0, 'balance');
INSERT INTO `orders` VALUES ('21d0eae1dd244eb89a2ab3f166966b96', 3, '2025-07-02 02:25:41', 2852, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 4, '', 0, 'balance');
INSERT INTO `orders` VALUES ('3dd3e08d220f41d8bd26b32d964b781d', 3, '2025-07-02 02:25:42', 2078, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 7, '', 0, 'balance');
INSERT INTO `orders` VALUES ('53a689bf91614613b5ab6ceccbd568f4', 2, '2025-07-02 02:29:25', 2427, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 3, '少辣', 1, 'balance');
INSERT INTO `orders` VALUES ('71d5f8938f45429a9090933d37df4d1e', 2, '2025-07-02 02:29:25', 1513, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 1, '快点上餐，饿死了', 1, 'alipay');
INSERT INTO `orders` VALUES ('9cbf5699bf4f43b69d3f11d119819507', 2, '2025-07-02 02:35:07', 1278, 'o_DQK7lCu3Vpj3pWHNx1K5rLcj4k', 2, '', 1, 'balance');
INSERT INTO `orders` VALUES ('a04e8a5653184495be1837e6378cb0b7', 3, '2025-07-02 02:29:25', 8628, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 10, '非常好吃', 1, 'balance');
INSERT INTO `orders` VALUES ('a4c9c743865f42c5be7102f34b63310d', 2, '2025-07-02 02:29:25', 2366, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 2, '', 2, 'wechat');
INSERT INTO `orders` VALUES ('aca72136af9c46e6a798e99e04de49c0', 2, '2025-07-02 02:47:40', 1182, 'o_DQK7lCu3Vpj3pWHNx1K5rLcj4k', 3, '666', 1, 'wechat');
INSERT INTO `orders` VALUES ('b54867594e784d96938cc5c1dff94d95', 1, '2025-07-02 02:25:46', 2090, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 5, '', 2, 'balance');
INSERT INTO `orders` VALUES ('cfb363d19ef445cfb6f55fca4256137a', 2, '2025-07-02 02:29:25', 600, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 4, '不加香菜', 3, 'balance');
INSERT INTO `orders` VALUES ('d0199cf9a3f84151b393aeb1a5b1fda9', 2, '2025-07-02 02:29:25', 2026, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 3, '我是少爷，先给我上餐', 3, 'balance');
INSERT INTO `orders` VALUES ('d086490a100d4edaa2ef246caaac1787', 1, '2025-07-02 05:54:08', 2866, 'undefined', 5, '', 1, 'alipay');
INSERT INTO `orders` VALUES ('da34aa6692334dd1a174bc15d1ee818c', 2, '2025-07-02 02:25:51', 3747, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 1, '', 4, 'balance');
INSERT INTO `orders` VALUES ('edc8dcaae8654904bc8cb7bf4a77c617', 1, '2025-07-02 02:09:43', 3498, 'o_DQK7kVbudR0ULw_HUbk1smiFrM', 7, '', 4, 'balance');
INSERT INTO `orders` VALUES ('eeac7bb1fdc74a669552dbbb6bdf3307', 1, '2025-07-02 05:51:07', 1642, 'undefined', 2, '666', 0, 'balance');
INSERT INTO `orders` VALUES ('ff74b6bfa963452da9dc6d091c8c552e', 2, '2025-07-02 02:55:56', 1400, 'o_DQK7lCu3Vpj3pWHNx1K5rLcj4k', 3, '', 4, 'balance');

-- ----------------------------
-- Table structure for pic1
-- ----------------------------
DROP TABLE IF EXISTS `pic1`;
CREATE TABLE `pic1`  (
  `pic1` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of pic1
-- ----------------------------
INSERT INTO `pic1` VALUES ('http://47.110.41.163:8081/images/p1.jpg');

-- ----------------------------
-- Table structure for pic2
-- ----------------------------
DROP TABLE IF EXISTS `pic2`;
CREATE TABLE `pic2`  (
  `pic1` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of pic2
-- ----------------------------
INSERT INTO `pic2` VALUES ('http://47.110.41.163:8081/images/p2.jpg');

-- ----------------------------
-- Table structure for pic3
-- ----------------------------
DROP TABLE IF EXISTS `pic3`;
CREATE TABLE `pic3`  (
  `pic1` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
  `pid` int NULL DEFAULT NULL
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of pic3
-- ----------------------------
INSERT INTO `pic3` VALUES ('http://47.110.41.163:8081/images/a1.jpg', 1);
INSERT INTO `pic3` VALUES ('http://47.110.41.163:8081/images/a2.jpg', 2);
INSERT INTO `pic3` VALUES ('http://47.110.41.163:8081/images/a3.jpg', 3);
INSERT INTO `pic3` VALUES ('http://47.110.41.163:8081/images/a4.jpg', 4);

-- ----------------------------
-- Table structure for shop
-- ----------------------------
DROP TABLE IF EXISTS `shop`;
CREATE TABLE `shop`  (
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
  `prices` int NULL DEFAULT NULL,
  `image` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL,
  `id` int NULL DEFAULT NULL,
  `stock` int NULL DEFAULT NULL
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of shop
-- ----------------------------
INSERT INTO `shop` VALUES ('飞天茅台', 10000, 'http://47.110.41.163:8081/images/shop1.png', 1, 10);
INSERT INTO `shop` VALUES ('国窖1573', 6000, 'http://47.110.41.163:8081/images/shop2.jpg', 2, 45);
INSERT INTO `shop` VALUES ('五粮液', 5000, 'http://47.110.41.163:8081/images/shop3.png', 3, 14);
INSERT INTO `shop` VALUES ('习酒', 4000, 'http://47.110.41.163:8081/images/shop4.jpg', 4, 19);

-- ----------------------------
-- Table structure for tables
-- ----------------------------
DROP TABLE IF EXISTS `tables`;
CREATE TABLE `tables`  (
  `table_id` int NOT NULL AUTO_INCREMENT COMMENT '餐桌编号',
  `use_number` int NOT NULL COMMENT '使用次数',
  PRIMARY KEY (`table_id`) USING BTREE,
  INDEX `tid`(`table_id` ASC, `use_number` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 7 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = COMPACT;

-- ----------------------------
-- Records of tables
-- ----------------------------
INSERT INTO `tables` VALUES (1, 12);
INSERT INTO `tables` VALUES (2, 52);
INSERT INTO `tables` VALUES (3, 4);
INSERT INTO `tables` VALUES (4, 3);
INSERT INTO `tables` VALUES (5, 8);
INSERT INTO `tables` VALUES (6, 7);

SET FOREIGN_KEY_CHECKS = 1;
