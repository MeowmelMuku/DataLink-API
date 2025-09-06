package com.iwe3.hzl.dao;

import com.iwe3.hzl.pojo.Customer;
import org.apache.ibatis.annotations.Insert;
import org.apache.ibatis.annotations.Select;
import org.apache.ibatis.annotations.Update;
import org.springframework.stereotype.Repository;

@Repository
public interface CustomerDao {
    //查询用户信息
    @Select("select * from customer where openid = #{openid}")
    Customer findByOpenid(String openid);

    //注册用户信息
    @Insert("insert into customer values(#{openid},#{nickName},#{phoneNumber},#{avatarUrl},0.00,0)")
    void registerCustomer(Customer customer);

    @Insert("update customer set money = money + #{money} where openid = #{openid}")
    void recharge(int money, String openid);

    //扣除用户的支付金额
    @Update("update customer set money = money - #{money} where openid = #{openid}")
    void UpdateMoney(double money, String openid);

    @Update("update customer set points = points + #{points} where openid = #{openid}")
    void UpdatePoint(int points, String openid);
}
