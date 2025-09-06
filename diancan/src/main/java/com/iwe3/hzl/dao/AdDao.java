package com.iwe3.hzl.dao;

import com.iwe3.hzl.pojo.Ad;
import org.apache.ibatis.annotations.Select;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AdDao {


    //获取所有广告
    @Select("select * from ad")
    List<Ad> getAllAd();
}
