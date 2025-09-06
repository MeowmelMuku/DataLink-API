package com.iwe3.hzl.dao;

import com.iwe3.hzl.pojo.Detail;
import com.iwe3.hzl.pojo.Order;
import org.apache.ibatis.annotations.Insert;
import org.apache.ibatis.annotations.Select;
import org.apache.ibatis.annotations.Update;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderDao {
    //根据订单状态与openid查询orders的数据
    @Select("select * from orders where openid = #{openid} and status = #{status} order by create_time desc")
    List<Order> getOrderByStatus(String openid, int status);

    //根据订单单号order id查询detail表的订单详情
    @Select("select * from detail where order_id = #{oid}")
    List<Detail> getDetailByOrderId(String oid);

    //根据oid取消订单
    @Update("update orders set status = 2 where oid = #{oid}")
    void cancelOrder(String oid);

    //插入订单数据到orders表
    @Insert("insert into orders(oid,table_id,create_time,total_price,openid,eat_number,remark,status,payway) values(#{oid},#{tableId},now(),#{totalPrice},#{openid},#{eatNumber},#{remark},#{status},#{payway})")
    void createOrder(Order order);

    //向detail表中插入数据
    @Insert("insert into detail(order_id,food_name,food_quantity,price,food_icon) values(#{orderId},#{foodName},#{foodQuantity},#{price},#{foodIcon})")
    void addDetail(Detail detail);


    @Update("update customer set money = money - #{money} where openid = #{openid}")
    void updateMoney(double money, String openid);

    //如果使用了优惠券 应该修改状态
    @Update("update mycoupon set status = 'used' ,usetime=now() where openid = #{openid} and couid = #{couid} and status='available'")
    void uesCoupon(String openid, String couid);

    //修改订单状态为1
    @Update("update orders set status = 1 where oid = #{oid}")
    void payOrder(String oid);
}
