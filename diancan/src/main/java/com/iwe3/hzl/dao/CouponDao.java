package com.iwe3.hzl.dao;

import com.iwe3.hzl.pojo.Coupon;
import com.iwe3.hzl.pojo.MyCoupon;
import org.apache.ibatis.annotations.Insert;
import org.apache.ibatis.annotations.Select;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CouponDao {
    @Select("select * from coupon where status='available'")
    List<Coupon> getAllCoupon();

    @Select("select * from coupon where id = #{couid}")
    Coupon getCouponByCouid(int couid);

    @Insert("insert into mycoupon(openid,couid,status,collTime,useTime) values(#{openid},#{couid},'available',now(),null)")
    void receiveCoupon(String openid, int couid);

    @Select("select * from mycoupon where  openid=#{openid} and couid=#{couid}")
    List<MyCoupon> getMyCoupon(String openid, int couid);

    //根据openid查询mycoupon表
    @Select("select * from mycoupon where openid=#{openid} and status='available'")
    List<MyCoupon> getAvailableCoupon(String openid);

    //根据couid查询coupon表中的详细详细
    @Select("select * from coupon where id=#{couid}")
    Coupon getCouponById(String couid);
}