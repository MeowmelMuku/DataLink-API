package com.iwe3.hzl.service;

import com.google.gson.Gson;
import com.google.gson.reflect.TypeToken;
import com.iwe3.hzl.api.OrderMap;
import com.iwe3.hzl.api.OrderVo;
import com.iwe3.hzl.dao.CustomerDao;
import com.iwe3.hzl.dao.OrderDao;
import com.iwe3.hzl.pojo.Customer;
import com.iwe3.hzl.pojo.Detail;
import com.iwe3.hzl.pojo.Order;
import com.iwe3.hzl.util.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class OrderServiceImpl implements OrderService {

    @Autowired
    private OrderDao orderDao;

    @Autowired
    private CustomerDao customerDao;

    //重写查询不同订单状态下的订单数据
    @Override
    public Result getOrderByStatus(String openid, int status) {
        //构建一个Result对象
        Result res = new Result();
        //创建一个List集合用于存储OrderMap数据
        List<OrderMap> orderMaps = new ArrayList<>(); //高级的集合---数组的升级版本
        //第一步：先根据openid和status去查询当前用户的订单数据
        List<Order> orderList = orderDao.getOrderByStatus(openid, status);
        //第二步：根据查询出来的订单id去查询对应的订单详情数据
        for (Order value : orderList) {
            //创建一个OrderMap对象
            OrderMap orderMap = new OrderMap();
            //根据索引可以获取到对应的订单Order
            //开始来封装数据
            orderMap.setOrderId(value.getOid());
            orderMap.setTableId(value.getTableId());
            orderMap.setStatus(status);
            orderMap.setTotalPrice(value.getTotalPrice());
            //根据查询出来的订单id去查询对应的订单详情数据
            List<Detail> details = orderDao.getDetailByOrderId(value.getOid());
            orderMap.setOrderDetailList(details);//封装订单的详情
            //将封装好的OrderMap存入到集合中
            orderMaps.add(orderMap);
        }
        res.setData(orderMaps);
        //返回res
        return res;
    }

    @Override
    public Result cancelOrder(String oid) {
        Result res = new Result();
        try {
            orderDao.cancelOrder(oid);
            res.setMessage("取消成功");
        } catch (Exception e) {
            System.out.println(e);
            res.setMessage("取消失败");
        }
        return res;
    }

    //重写创建订单的方法
    @Override
    public Result createOrder(int couid, OrderVo orderVo) {
        //构建Result对象
        Result res = new Result();
        //手动构建出一个Order对象，数据从OrderVo中获取
        Order order = new Order();
        //设置oid的值--手动生成
        order.setOid(UUID.randomUUID().toString().replace("-", ""));
        order.setTableId(orderVo.getTableId());
        order.setTotalPrice(orderVo.getTotalPrice());
        order.setOpenid(orderVo.getOpenid());
        order.setPayway(orderVo.getPayway());
        order.setEatNumber(orderVo.getEatNumber());
        order.setRemark(orderVo.getRemark());
        //继续处理我们的订单详情----难点：如何将一个字符串的orderDetail转换为一个集合对象
        //如何将一个字符串类型的订单详情转换为List<Detail>集合类型的订单详情
        /* String ---> List */
        List<Detail> details =
                new Gson().fromJson(orderVo.getOrderDetail(),
                        new TypeToken<List<Detail>>() {
                        }.getType());
        //第一步：先查询用户的余额是否足够
        Customer customer = customerDao.findByOpenid(orderVo.getOpenid());
        //判断用户的余额是否足够支付本次的总金额
        try {
            if (customer.getMoney() >= orderVo.getTotalPrice()) {
                //设置订单状态为1
                order.setStatus(1);
                //说明足够支付本次的订单金额
                orderDao.createOrder(order);
                //继续往detail表中插入数据进去
                //orderDao.addDetail();//?我没有拿到从小程序端传递过来的detail
                //用户对应的余额需要修改
                orderDao.updateMoney(order.getTotalPrice(), order.getOpenid());
                customerDao.UpdatePoint(order.getTotalPrice(), order.getOpenid());
                res.setMessage("支付成功,等待上餐");
            } else {
                //设置订单状态为0
                order.setStatus(0);
                //说明不足以支付本次的订单金额
                orderDao.createOrder(order); //还差oid和status的值
                //继续往detail表中插入数据进去
                //orderDao.addDetail();
                res.setMessage("支付失败,余额不足");
            }
            //无论是否余额足够支付订单金额，我们的detail表中的数据都要进行插入
            for (Detail detail : details) {
                //设置order_id的值  String字符串类型
                detail.setOrderId(order.getOid());
                orderDao.addDetail(detail);
            }
            //最后一件事情---判断用户是否是用来优惠券---稍后来实现
            if (couid != -1) {
                //使用了优惠券
                orderDao.uesCoupon(order.getOpenid(), couid + "");
            }

        } catch (Exception e) {
            System.out.println(e);
            res.setMessage("未知错误...");
        }
        //返回res
        return res;
    }

    //重写支付订单的方法
    @Override
    public Result payOrder(String openid, double money, String oid) {
        Result res = new Result();

        Customer customer = customerDao.findByOpenid(openid);
        try {
            //判断余额
            if (customer.getMoney() >= money) {
                //先扣
                customerDao.UpdateMoney(money, openid);
                customerDao.UpdatePoint((int) money, openid);
                //再修改订单的状态为1
                orderDao.payOrder(oid);
                res.setMessage("支付成功");
            } else {
                res.setMessage("余额不足");
            }
        } catch (Exception e) {
            System.out.println(e);
        }
        return res;
    }

}
