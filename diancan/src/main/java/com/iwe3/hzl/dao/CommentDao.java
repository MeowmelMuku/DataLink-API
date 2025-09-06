package com.iwe3.hzl.dao;

import com.iwe3.hzl.pojo.Comment;
import com.iwe3.hzl.pojo.MyComment;
import org.apache.ibatis.annotations.Delete;
import org.apache.ibatis.annotations.Insert;
import org.apache.ibatis.annotations.Select;
import org.apache.ibatis.annotations.Update;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CommentDao {

    //根据openid查询所有评论数据
    @Select("select * from comment where openid = #{openid} order by createtime desc")
    List<MyComment> getAllComment(String openid);

    @Delete("delete from comment where comment_id=#{commentId} and openid=#{openid} ")
    void deleteComment(String commentId, String openid);

    @Insert("insert into comment (order_id,openid,nickname,comment,table_id,score,createtime)values(#{orderId},#{openid},#{nickname},#{comment},#{tableId},#{score},now())")
    void submitComment(Comment comment);

    @Update("update orders set status=4 where oid=#{oid}")
    void updateOrder(String oid);

    @Select("select * from comment where order_id=#{orderId}")
    MyComment checkComment(String orderId);

}