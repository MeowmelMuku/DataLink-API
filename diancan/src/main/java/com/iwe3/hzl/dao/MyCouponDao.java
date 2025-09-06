package com.iwe3.hzl.dao;

import com.iwe3.hzl.pojo.MyCoupon;
import org.apache.ibatis.annotations.Select;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MyCouponDao {


    //根据openid查询所有评论数据
    @Select("select * from mycoupon where openid=#{openid}")
    List<MyCoupon> getMyCoupon(String openid);


}